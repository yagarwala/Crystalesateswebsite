import { createInsertSchema } from "drizzle-zod";
import { pgTable, serial, text, timestamp, varchar } from "drizzle-orm/pg-core";
import { z } from "zod/v4";

export const inquiriesTable = pgTable("inquiries", {
  id: serial("id").primaryKey(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  formType: varchar("form_type", { length: 24 }).notNull(),
  purpose: varchar("purpose", { length: 32 }),
  name: varchar("name", { length: 120 }).notNull(),
  email: varchar("email", { length: 254 }).notNull(),
  phone: varchar("phone", { length: 60 }),
  city: varchar("city", { length: 120 }),
  landLocation: varchar("land_location", { length: 250 }),
  approximateLandSize: varchar("approximate_land_size", { length: 100 }),
  company: varchar("company", { length: 180 }),
  discipline: varchar("discipline", { length: 64 }),
  website: varchar("website", { length: 1000 }),
  message: text("message"),
  sourcePagePath: varchar("source_page_path", { length: 300 }).notNull(),
  userAgent: varchar("user_agent", { length: 1000 }),
});

export const insertInquirySchema = createInsertSchema(inquiriesTable).omit({
  id: true,
  createdAt: true,
});

export type InsertInquiry = z.infer<typeof insertInquirySchema>;
export type Inquiry = typeof inquiriesTable.$inferSelect;
