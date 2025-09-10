import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, boolean, integer, json } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Users table
export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  avatar: text("avatar"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Accounts table
export const accounts = pgTable("accounts", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  cnpj: text("cnpj").notNull().unique(),
  sector: text("sector").notNull(),
  size: text("size").notNull(), // Enterprise, Mid-Market, SMB
  icp: text("icp").notNull(), // ICP classification
  potential: text("potential").notNull(), // A, B, C
  status: text("status").notNull().default("active"), // active, inactive, prospect
  description: text("description"),
  website: text("website"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// Contacts table
export const contacts = pgTable("contacts", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  accountId: varchar("account_id").references(() => accounts.id).notNull(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  phone: text("phone"),
  linkedin: text("linkedin"),
  role: text("role").notNull(), // decisor, influenciador
  department: text("department"),
  seniority: text("seniority"),
  isActive: boolean("is_active").default(true).notNull(),
  lgpdConsent: json("lgpd_consent").$type<{
    email: boolean;
    sms: boolean;
    linkedin: boolean;
    updatedAt: string;
  }>().default({ email: false, sms: false, linkedin: false, updatedAt: new Date().toISOString() }),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// Signals table for tracking movements/changes
export const signals = pgTable("signals", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  contactId: varchar("contact_id").references(() => contacts.id),
  accountId: varchar("account_id").references(() => accounts.id),
  type: text("type").notNull(), // hiring, promotion, departure, company_move
  description: text("description").notNull(),
  source: text("source").notNull(), // LinkedIn, API, Manual
  priority: text("priority").notNull().default("medium"), // high, medium, low
  isProcessed: boolean("is_processed").default(false).notNull(),
  metadata: json("metadata").$type<Record<string, any>>(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Events table
export const events = pgTable("events", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  type: text("type").notNull(), // webinar, summit, workshop
  description: text("description"),
  targetIcp: text("target_icp").notNull(),
  capacity: integer("capacity").notNull(),
  status: text("status").notNull().default("draft"), // draft, active, completed
  startDate: timestamp("start_date"),
  endDate: timestamp("end_date"),
  location: text("location"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// Event invitations table
export const eventInvitations = pgTable("event_invitations", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  eventId: varchar("event_id").references(() => events.id).notNull(),
  contactId: varchar("contact_id").references(() => contacts.id).notNull(),
  status: text("status").notNull().default("pending"), // pending, confirmed, declined, attended
  matchScore: integer("match_score"), // 0-100 matching score
  invitedAt: timestamp("invited_at").defaultNow().notNull(),
  respondedAt: timestamp("responded_at"),
});

// Templates table for automation
export const templates = pgTable("templates", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  type: text("type").notNull(), // email, sms, linkedin
  subject: text("subject"),
  content: text("content").notNull(),
  variables: json("variables").$type<string[]>().default([]),
  isActive: boolean("is_active").default(true).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// Automation sequences table
export const automationSequences = pgTable("automation_sequences", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  description: text("description"),
  trigger: text("trigger").notNull(), // signal_type, manual, event
  steps: json("steps").$type<Array<{
    id: string;
    type: 'email' | 'sms' | 'linkedin' | 'wait';
    templateId?: string;
    delay?: number; // delay in hours
    conditions?: Record<string, any>;
  }>>().default([]),
  isActive: boolean("is_active").default(true).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// Data enrichment requests table
export const enrichmentRequests = pgTable("enrichment_requests", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  contactId: varchar("contact_id").references(() => contacts.id),
  accountId: varchar("account_id").references(() => accounts.id),
  provider: text("provider").notNull(), // clearbit, zoominfo, etc
  requestType: text("request_type").notNull(), // contact, company
  status: text("status").notNull().default("pending"), // pending, completed, failed
  originalData: json("original_data").$type<Record<string, any>>(),
  enrichedData: json("enriched_data").$type<Record<string, any>>(),
  cost: integer("cost"), // cost in cents
  requestedAt: timestamp("requested_at").defaultNow().notNull(),
  completedAt: timestamp("completed_at"),
});

// Insert schemas
export const insertUserSchema = createInsertSchema(users).omit({ id: true, createdAt: true });
export const insertAccountSchema = createInsertSchema(accounts).omit({ id: true, createdAt: true, updatedAt: true });
export const insertContactSchema = createInsertSchema(contacts).omit({ id: true, createdAt: true, updatedAt: true });
export const insertSignalSchema = createInsertSchema(signals).omit({ id: true, createdAt: true });
export const insertEventSchema = createInsertSchema(events).omit({ id: true, createdAt: true, updatedAt: true });
export const insertEventInvitationSchema = createInsertSchema(eventInvitations).omit({ id: true, invitedAt: true });
export const insertTemplateSchema = createInsertSchema(templates).omit({ id: true, createdAt: true, updatedAt: true });
export const insertAutomationSequenceSchema = createInsertSchema(automationSequences).omit({ id: true, createdAt: true, updatedAt: true });
export const insertEnrichmentRequestSchema = createInsertSchema(enrichmentRequests).omit({ id: true, requestedAt: true });

// Types
export type User = typeof users.$inferSelect;
export type InsertUser = z.infer<typeof insertUserSchema>;
export type Account = typeof accounts.$inferSelect;
export type InsertAccount = z.infer<typeof insertAccountSchema>;
export type Contact = typeof contacts.$inferSelect;
export type InsertContact = z.infer<typeof insertContactSchema>;
export type Signal = typeof signals.$inferSelect;
export type InsertSignal = z.infer<typeof insertSignalSchema>;
export type Event = typeof events.$inferSelect;
export type InsertEvent = z.infer<typeof insertEventSchema>;
export type EventInvitation = typeof eventInvitations.$inferSelect;
export type InsertEventInvitation = z.infer<typeof insertEventInvitationSchema>;
export type Template = typeof templates.$inferSelect;
export type InsertTemplate = z.infer<typeof insertTemplateSchema>;
export type AutomationSequence = typeof automationSequences.$inferSelect;
export type InsertAutomationSequence = z.infer<typeof insertAutomationSequenceSchema>;
export type EnrichmentRequest = typeof enrichmentRequests.$inferSelect;
export type InsertEnrichmentRequest = z.infer<typeof insertEnrichmentRequestSchema>;

// Extended types for API responses
export type ContactWithAccount = Contact & { account: Account };
export type SignalWithDetails = Signal & { contact?: Contact; account?: Account };
export type EventWithInvitations = Event & { invitations: (EventInvitation & { contact: Contact })[] };
export type AccountWithContacts = Account & { contacts: Contact[] };
