import { pgTable, text, serial, integer, boolean, timestamp, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// === CONTACTS ===
export const contacts = pgTable("contacts", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  phone: text("phone").notNull(),
  source: text("source").notNull(), // e.g., "Website", "Referral"
  tags: text("tags").array(),
  optIn: boolean("opt_in").default(true),
  assignedTo: text("assigned_to"),
  status: text("status").default("New"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertContactSchema = createInsertSchema(contacts).omit({ id: true, createdAt: true });

// === CAMPAIGNS ===
export const campaigns = pgTable("campaigns", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  status: text("status").notNull(), // Draft, Scheduled, Sent
  audience: text("audience").notNull(),
  sentCount: integer("sent_count").default(0),
  deliveredCount: integer("delivered_count").default(0),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertCampaignSchema = createInsertSchema(campaigns).omit({ id: true, createdAt: true });

// === TEMPLATES ===
export const templates = pgTable("templates", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  category: text("category").notNull(), // Utility, Marketing, Auth
  language: text("language").notNull(),
  status: text("status").notNull(), // Approved, Pending, Rejected
  type: text("type").notNull(), // Text, Image, Video
  statsMessages: integer("stats_messages").default(0),
  statsCalls: integer("stats_calls").default(0),
  statsLinks: integer("stats_links").default(0),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertTemplateSchema = createInsertSchema(templates).omit({ id: true, createdAt: true });

// === PROJECTS ===
export const projects = pgTable("projects", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  owner: text("owner").notNull(),
  status: text("status").notNull(), // Active, Completed
  startDate: text("start_date"),
  endDate: text("end_date"),
  duration: text("duration"),
});

export const insertProjectSchema = createInsertSchema(projects).omit({ id: true });

// === TASKS ===
export const tasks = pgTable("tasks", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  projectId: integer("project_id"),
  owner: text("owner").notNull(),
  status: text("status").notNull(),
  priority: text("priority").notNull(), // Urgent, High, Medium, Low
  progress: integer("progress").default(0),
  dueDate: text("due_date"),
});

export const insertTaskSchema = createInsertSchema(tasks).omit({ id: true });

// === CHATS & MESSAGES (Inbox Mock) ===
export const chats = pgTable("chats", {
  id: serial("id").primaryKey(),
  contactId: integer("contact_id").notNull(),
  contactName: text("contact_name").notNull(),
  lastMessage: text("last_message"),
  unreadCount: integer("unread_count").default(0),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const messages = pgTable("messages", {
  id: serial("id").primaryKey(),
  chatId: integer("chat_id").notNull(),
  content: text("content").notNull(),
  sender: text("sender").notNull(), // "user" (agent) or "contact"
  timestamp: timestamp("timestamp").defaultNow(),
});

// === TYPES ===
export type Contact = typeof contacts.$inferSelect;
export type InsertContact = z.infer<typeof insertContactSchema>;
export type Campaign = typeof campaigns.$inferSelect;
export type Template = typeof templates.$inferSelect;
export type Project = typeof projects.$inferSelect;
export type Task = typeof tasks.$inferSelect;
export type Chat = typeof chats.$inferSelect;
export type Message = typeof messages.$inferSelect;

// Request Types
export type CreateContactRequest = InsertContact;
export type CreateCampaignRequest = z.infer<typeof insertCampaignSchema>;
export type CreateTemplateRequest = z.infer<typeof insertTemplateSchema>;
export type CreateProjectRequest = z.infer<typeof insertProjectSchema>;
export type CreateTaskRequest = z.infer<typeof insertTaskSchema>;
