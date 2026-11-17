import { Router, type IRouter } from "express";
import { CreateInquiryBody, CreateInquiryResponse } from "@workspace/api-zod";
import { db, inquiriesTable } from "@workspace/db";
import { notifyInquiry } from "../lib/inquiry-notifier";

const router: IRouter = Router();

const WINDOW_MS = 10 * 60 * 1000;
const MAX_SUBMISSIONS = 5;
const MIN_FORM_AGE_MS = 3_000;
const submissionsByIp = new Map<string, number[]>();
let nextCleanupAt = 0;

const InquirySubmissionSchema = CreateInquiryBody.superRefine((input, context) => {
  if (!input.name.trim()) {
    context.addIssue({ code: "custom", path: ["name"], message: "Name is required." });
  }
  if (input.formType === "contact") {
    if (!input.purpose) {
      context.addIssue({ code: "custom", path: ["purpose"], message: "Purpose is required." });
    }
    if (!input.message?.trim()) {
      context.addIssue({ code: "custom", path: ["message"], message: "Message is required." });
    }
  }
  if (input.formType === "landowner") {
    if (!input.landLocation?.trim()) {
      context.addIssue({ code: "custom", path: ["landLocation"], message: "Land location is required." });
    }
    if (!input.approximateLandSize?.trim()) {
      context.addIssue({ code: "custom", path: ["approximateLandSize"], message: "Approximate land size is required." });
    }
  }
  if (input.formType === "private_access" && !input.city?.trim()) {
    context.addIssue({ code: "custom", path: ["city"], message: "City is required." });
  }
  if ((input.formType === "broker" || input.formType === "partner") && !input.message?.trim()) {
    context.addIssue({ code: "custom", path: ["message"], message: "Message is required." });
  }
  if (input.formType === "partner") {
    if (!input.company?.trim()) {
      context.addIssue({ code: "custom", path: ["company"], message: "Firm or company is required." });
    }
    if (!input.discipline) {
      context.addIssue({ code: "custom", path: ["discipline"], message: "Discipline is required." });
    }
  }
  if (input.formType !== "contact" && input.purpose != null) {
    context.addIssue({ code: "custom", path: ["purpose"], message: "Purpose is only valid for contact inquiries." });
  }
  if (input.formType !== "partner" && input.discipline != null) {
    context.addIssue({ code: "custom", path: ["discipline"], message: "Discipline is only valid for development partner inquiries." });
  }
  if (input.formType !== "partner" && input.website != null) {
    context.addIssue({ code: "custom", path: ["website"], message: "Website is only valid for development partner inquiries." });
  }
});

function allowSubmission(ip: string, now: number): boolean {
  if (now >= nextCleanupAt) {
    for (const [key, timestamps] of submissionsByIp) {
      const recent = timestamps.filter((timestamp) => now - timestamp < WINDOW_MS);
      if (recent.length) submissionsByIp.set(key, recent);
      else submissionsByIp.delete(key);
    }
    nextCleanupAt = now + 60_000;
  }

  const recent = (submissionsByIp.get(ip) ?? []).filter(
    (timestamp) => now - timestamp < WINDOW_MS,
  );
  if (recent.length >= MAX_SUBMISSIONS) {
    submissionsByIp.set(ip, recent);
    return false;
  }
  recent.push(now);
  submissionsByIp.set(ip, recent);
  return true;
}

function trimTextFields(body: unknown): unknown {
  if (!body || typeof body !== "object" || Array.isArray(body)) return body;
  const input = { ...body } as Record<string, unknown>;
  for (const field of [
    "formType",
    "purpose",
    "name",
    "email",
    "phone",
    "city",
    "landLocation",
    "approximateLandSize",
    "company",
    "discipline",
    "website",
    "message",
    "honeypot",
  ]) {
    if (typeof input[field] === "string") input[field] = input[field].trim();
  }
  return input;
}

function cleanOptional(value: string | null | undefined): string | null {
  const cleaned = value?.trim();
  return cleaned ? cleaned : null;
}

function normalizePurpose(purpose: string | null | undefined): string | null {
  if (!purpose) return null;
  if (purpose === "architecture" || purpose === "construction") return "development";
  return purpose;
}

function getSourcePagePath(
  referer: string | undefined,
  formType: "contact" | "landowner" | "private_access" | "broker" | "partner",
): string {
  const fallback = {
    contact: "/contact/",
    landowner: "/landowners/",
    private_access: "/private-access/",
    broker: "/partners/brokers/",
    partner: "/partners/development/",
  }[formType];
  if (!referer) return fallback;

  try {
    const pathname = new URL(referer).pathname.replace(/\/+$/, "") || "/";
    const allowed = new Set([
      "/contact",
      "/landowners",
      "/private-access",
      "/partners/brokers",
      "/partners/development",
    ]);
    return allowed.has(pathname) ? `${pathname}/` : fallback;
  } catch {
    return fallback;
  }
}

router.post("/inquiries", async (req, res): Promise<void> => {
  const now = Date.now();
  const ip = req.ip || req.socket.remoteAddress || "unknown";
  if (!allowSubmission(ip, now)) {
    req.log.warn({ event: "inquiry_rate_limited" }, "Inquiry rate limit reached");
    res.status(429).json({ error: "Please try again later." });
    return;
  }

  const rawBody = req.body as { honeypot?: unknown } | undefined;
  if (typeof rawBody?.honeypot === "string" && rawBody.honeypot.trim()) {
    req.log.info({ event: "inquiry_honeypot" }, "Honeypot inquiry ignored");
    res.status(200).json(CreateInquiryResponse.parse({ ok: true }));
    return;
  }

  const parsed = InquirySubmissionSchema.safeParse(trimTextFields(req.body));
  if (!parsed.success) {
    req.log.warn({ event: "inquiry_invalid" }, "Invalid inquiry rejected");
    res.status(400).json({ error: "Please check the information and try again." });
    return;
  }

  const input = parsed.data;
  const name = input.name.trim();
  const email = input.email.trim();
  const message = cleanOptional(input.message);
  const city = cleanOptional(input.city);
  const landLocation = cleanOptional(input.landLocation);
  const approximateLandSize = cleanOptional(input.approximateLandSize);

  if (now - input.renderedAt < MIN_FORM_AGE_MS || input.renderedAt > now + 10_000) {
    req.log.warn({ event: "inquiry_too_fast" }, "Inquiry submitted before the form was ready");
    res.status(400).json({ error: "Please wait a moment, then try again." });
    return;
  }

  try {
    const [saved] = await db
      .insert(inquiriesTable)
      .values({
        formType: input.formType,
        purpose: input.formType === "contact" ? normalizePurpose(input.purpose) : null,
        name,
        email,
        phone: cleanOptional(input.phone),
        city,
        landLocation,
        approximateLandSize,
        company: cleanOptional(input.company),
        discipline: cleanOptional(input.discipline),
        website: cleanOptional(input.website),
        message,
        sourcePagePath: getSourcePagePath(req.get("referer"), input.formType),
        userAgent: cleanOptional(req.get("user-agent")?.slice(0, 1000)),
      })
      .returning();

    if (saved) {
      await notifyInquiry(saved, req.log);
    }

    res.status(200).json(CreateInquiryResponse.parse({ ok: true }));
  } catch {
    req.log.error({ event: "inquiry_save_failed" }, "Inquiry could not be saved");
    res.status(500).json({ error: "The inquiry could not be saved." });
  }
});

export default router;
