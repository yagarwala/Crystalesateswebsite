import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import { Link } from "wouter";
import { useCreateInquiry, type InquiryInput } from "@workspace/api-client-react";
import { CONTACT_EMAIL, PURPOSES, type PurposeSlug } from "@/lib/site";

type FormType = InquiryInput["formType"];
type PurposeValue = PurposeSlug | "";
type FieldName =
  | "name"
  | "email"
  | "phone"
  | "city"
  | "landLocation"
  | "approximateLandSize"
  | "company"
  | "discipline"
  | "website"
  | "message"
  | "purpose";

type FormValues = Record<Exclude<FieldName, "purpose"> | "honeypot", string>;

type InquiryFormProps = {
  formType: FormType;
  purpose?: PurposeValue;
  onPurposeChange?: (purpose: PurposeValue) => void;
  messageLabel: string;
  messagePlaceholder?: string;
  messageRequired?: boolean;
  submitLabel: string;
  testId: string;
};

const FIELD_CLASS =
  "block w-full border-0 border-b border-patina/30 bg-transparent px-0 py-3 text-[1rem] leading-relaxed text-ink outline-none transition-colors placeholder:text-ink/40 focus:border-patina focus:ring-0";
const LABEL_CLASS = "block text-[0.72rem] tracking-[0.1em] text-ink/65";
const ERROR_CLASS = "mt-1 text-[0.78rem] leading-relaxed text-[#8a4d3b]";

const INITIAL_VALUES: FormValues = {
  name: "",
  email: "",
  phone: "",
  city: "",
  landLocation: "",
  approximateLandSize: "",
  company: "",
  discipline: "",
  website: "",
  message: "",
  honeypot: "",
};

export function InquiryForm({
  formType,
  purpose = "",
  onPurposeChange,
  messageLabel,
  messagePlaceholder,
  messageRequired = false,
  submitLabel,
  testId,
}: InquiryFormProps) {
  const [values, setValues] = useState<FormValues>({ ...INITIAL_VALUES });
  const [errors, setErrors] = useState<Partial<Record<FieldName, string>>>({});
  const [submitError, setSubmitError] = useState(false);
  const [success, setSuccess] = useState(false);
  const [renderedAt, setRenderedAt] = useState<number | null>(null);
  const mutation = useCreateInquiry();

  useEffect(() => {
    setRenderedAt(Date.now());
  }, []);

  function update(field: keyof FormValues, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
    setSubmitError(false);
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors: Partial<Record<FieldName, string>> = {};
    const name = values.name.trim();
    const email = values.email.trim();

    if (!name) nextErrors.name = "Please enter your name.";
    if (!email) nextErrors.email = "Please enter your email address.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (formType === "contact" && !purpose) {
      nextErrors.purpose = "Please choose a purpose for your note.";
    }
    if (formType === "contact" && !values.message.trim()) {
      nextErrors.message = "Please add a message.";
    }
    if ((formType === "broker" || formType === "partner") && !values.message.trim()) {
      nextErrors.message = "Please add a message.";
    }
    if (formType === "landowner" && !values.landLocation.trim()) {
      nextErrors.landLocation = "Please add the city or county.";
    }
    if (formType === "landowner" && !values.approximateLandSize.trim()) {
      nextErrors.approximateLandSize = "Please add an approximate size.";
    }
    if (formType === "private_access" && !values.city.trim()) {
      nextErrors.city = "Please enter your city.";
    }
    if (formType === "partner" && !values.company.trim()) {
      nextErrors.company = "Please enter your firm or company.";
    }
    if (formType === "partner" && !values.discipline) {
      nextErrors.discipline = "Please choose a discipline.";
    }
    if (formType === "partner" && values.website.trim()) {
      try {
        const website = new URL(values.website.trim());
        if (website.protocol !== "http:" && website.protocol !== "https:") {
          nextErrors.website = "Please enter a website link beginning with https://.";
        }
      } catch {
        nextErrors.website = "Please enter a valid website link.";
      }
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;

    const input: InquiryInput = {
      formType,
      purpose: formType === "contact" ? (purpose as PurposeSlug) : null,
      name,
      email,
      phone: values.phone.trim() || null,
      city: values.city.trim() || null,
      landLocation: values.landLocation.trim() || null,
      approximateLandSize: values.approximateLandSize.trim() || null,
      company: values.company.trim() || null,
      discipline: values.discipline ? (values.discipline as InquiryInput["discipline"]) : null,
      website: values.website.trim() || null,
      message: values.message.trim() || null,
      honeypot: values.honeypot,
      renderedAt: renderedAt ?? Date.now(),
    };

    setSubmitError(false);
    try {
      await mutation.mutateAsync({ data: input });
      setSuccess(true);
      // GA4 generate_lead hook point: add a consent-aware event here only if analytics is enabled later.
      // Nothing is loaded or executed for analytics by this form.
    } catch {
      setSubmitError(true);
    }
  }

  const errorId = (field: FieldName) => `${testId}-${field}-error`;
  const fieldError = (field: FieldName) =>
    errors[field] ? (
      <p id={errorId(field)} className={ERROR_CLASS} role="alert">
        {errors[field]}
      </p>
    ) : null;
  const inputProps = (field: Exclude<FieldName, "purpose">) => ({
    id: `${testId}-${field}`,
    name: field,
    value: values[field],
    onChange: (event: ChangeEvent<HTMLInputElement>) => update(field, event.target.value),
    "aria-invalid": Boolean(errors[field]),
    "aria-describedby": errors[field] ? errorId(field) : undefined,
  });

  if (success) {
    return (
      <p
        className="border-l border-gold-deep/50 py-2 pl-5 font-display text-[1.35rem] font-light leading-relaxed text-patina sm:text-[1.55rem]"
        role="status"
        aria-live="polite"
        data-testid={`${testId}-success`}
      >
        Thank you. We read every note ourselves and will reply personally.
      </p>
    );
  }

  return (
    <form onSubmit={submit} noValidate data-testid={testId} className="space-y-6">
      <div>
        <label htmlFor={`${testId}-name`} className={LABEL_CLASS}>Name</label>
        <input {...inputProps("name")} type="text" autoComplete="name" maxLength={120} required className={FIELD_CLASS} />
        {fieldError("name")}
      </div>

      <div>
        <label htmlFor={`${testId}-email`} className={LABEL_CLASS}>Email</label>
        <input {...inputProps("email")} type="email" autoComplete="email" maxLength={254} required className={FIELD_CLASS} />
        {fieldError("email")}
      </div>

      {formType !== "private_access" && (
        <div>
          <label htmlFor={`${testId}-phone`} className={LABEL_CLASS}>Phone (optional)</label>
          <input {...inputProps("phone")} type="tel" autoComplete="tel" maxLength={60} className={FIELD_CLASS} />
          {fieldError("phone")}
        </div>
      )}

      {formType === "contact" && (
        <div>
          <label htmlFor={`${testId}-purpose`} className={LABEL_CLASS}>Purpose</label>
          <select
            id={`${testId}-purpose`}
            name="purpose"
            value={purpose}
            onChange={(event) => {
              onPurposeChange?.(event.target.value as PurposeValue);
              setErrors((current) => ({ ...current, purpose: undefined }));
            }}
            aria-invalid={Boolean(errors.purpose)}
            aria-describedby={errors.purpose ? errorId("purpose") : undefined}
            required
            className={`${FIELD_CLASS} cursor-pointer`}
          >
            <option value="" disabled>Choose a purpose</option>
            {PURPOSES.map((option) => (
              <option key={option.slug} value={option.slug}>{option.label}</option>
            ))}
          </select>
          {fieldError("purpose")}
        </div>
      )}

      {formType === "landowner" && (
        <>
          <div>
            <label htmlFor={`${testId}-landLocation`} className={LABEL_CLASS}>Property location (city or county)</label>
            <input {...inputProps("landLocation")} type="text" maxLength={250} required className={FIELD_CLASS} />
            {fieldError("landLocation")}
          </div>
          <div>
            <label htmlFor={`${testId}-approximateLandSize`} className={LABEL_CLASS}>Approximate lot or land size</label>
            <input {...inputProps("approximateLandSize")} type="text" maxLength={100} required className={FIELD_CLASS} />
            {fieldError("approximateLandSize")}
          </div>
        </>
      )}

      {formType === "private_access" && (
        <div>
          <label htmlFor={`${testId}-city`} className={LABEL_CLASS}>City</label>
          <input {...inputProps("city")} type="text" autoComplete="address-level2" maxLength={120} required className={FIELD_CLASS} />
          {fieldError("city")}
        </div>
      )}

      {(formType === "broker" || formType === "partner") && (
        <div>
          <label htmlFor={`${testId}-company`} className={LABEL_CLASS}>
            {formType === "broker" ? "Brokerage / company (optional)" : "Firm / company"}
          </label>
          <input
            {...inputProps("company")}
            type="text"
            autoComplete="organization"
            maxLength={180}
            required={formType === "partner"}
            className={FIELD_CLASS}
          />
          {fieldError("company")}
        </div>
      )}

      {formType === "partner" && (
        <>
          <div>
            <label htmlFor={`${testId}-discipline`} className={LABEL_CLASS}>Discipline</label>
            <select
              id={`${testId}-discipline`}
              name="discipline"
              value={values.discipline}
              onChange={(event) => update("discipline", event.target.value)}
              aria-invalid={Boolean(errors.discipline)}
              aria-describedby={errors.discipline ? errorId("discipline") : undefined}
              required
              className={`${FIELD_CLASS} cursor-pointer`}
            >
              <option value="" disabled>Choose a discipline</option>
              {[
                "Architecture",
                "General contracting",
                "Engineering",
                "Compliance & permitting",
                "Landscape design",
                "Interior design",
                "Other",
              ].map((discipline) => (
                <option key={discipline} value={discipline}>{discipline}</option>
              ))}
            </select>
            {fieldError("discipline")}
          </div>
          <div>
            <label htmlFor={`${testId}-website`} className={LABEL_CLASS}>Website / portfolio link (optional)</label>
            <input
              {...inputProps("website")}
              type="url"
              autoComplete="url"
              maxLength={1000}
              placeholder="https://"
              className={FIELD_CLASS}
            />
            {fieldError("website")}
          </div>
        </>
      )}

      <div>
        <label htmlFor={`${testId}-message`} className={LABEL_CLASS}>{messageLabel}</label>
        <textarea
          id={`${testId}-message`}
          name="message"
          value={values.message}
          onChange={(event) => update("message", event.target.value)}
          rows={4}
          maxLength={4000}
          required={messageRequired}
          placeholder={messagePlaceholder}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? errorId("message") : undefined}
          className={`${FIELD_CLASS} resize-y`}
        />
        {fieldError("message")}
      </div>

      <div className="sr-only" aria-hidden="true">
        <label htmlFor={`${testId}-honeypot`}>Leave this field blank</label>
        <input
          id={`${testId}-honeypot`}
          name="honeypot"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.honeypot}
          onChange={(event) => update("honeypot", event.target.value)}
        />
      </div>
      <input type="hidden" name="renderedAt" value={renderedAt ?? ""} />

      {submitError && (
        <p className="text-[0.88rem] leading-relaxed text-[#8a4d3b]" role="alert" data-testid={`${testId}-error`}>
          Something went wrong. Please try again, or write to{" "}
          <a href={`mailto:${CONTACT_EMAIL}`} className="link-quiet whitespace-nowrap">{CONTACT_EMAIL}</a>.
        </p>
      )}

      <div>
        <button
          type="submit"
          disabled={mutation.isPending}
          className="cta-arrow btn-press inline-flex items-center gap-4 bg-patina px-6 py-4 text-[0.84rem] tracking-[0.05em] text-ivory transition-colors hover:bg-patina-deep disabled:cursor-wait disabled:opacity-60"
          data-testid={`${testId}-submit`}
        >
          {mutation.isPending ? "Sending…" : submitLabel}
        </button>
        <p className="mt-3 text-[0.75rem] leading-relaxed text-ink/55">
          We use your details to respond to and evaluate your inquiry, and keep them as described in our{" "}
          <Link href="/privacy/" className="link-quiet text-patina">privacy policy</Link>.
        </p>
      </div>
    </form>
  );
}
