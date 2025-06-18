import { pgTable, text, serial, integer, boolean, timestamp, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  username: text("username").notNull().unique(),
  email: text("email"),
  profileImageUrl: text("profile_image_url"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const messages = pgTable("messages", {
  id: serial("id").primaryKey(),
  content: text("content").notNull(),
  isUser: boolean("is_user").notNull(),
  userId: integer("user_id"),
  metadata: jsonb("metadata"), // For storing generative UI components
  createdAt: timestamp("created_at").defaultNow(),
});

export const socialStats = pgTable("social_stats", {
  id: serial("id").primaryKey(),
  platform: text("platform").notNull(), // youtube, twitter, linkedin, github
  followers: integer("followers").default(0),
  connections: integer("connections").default(0),
  stars: integer("stars").default(0),
  lastUpdated: timestamp("last_updated").defaultNow(),
});

export const knowledgeItems = pgTable("knowledge_items", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  content: text("content").notNull(),
  category: text("category"), // AI/ML, Web Dev, Crypto, etc.
  source: text("source"), // obsidian, zotero, github
  connections: integer("connections").default(0),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const recentActivity = pgTable("recent_activity", {
  id: serial("id").primaryKey(),
  description: text("description").notNull(),
  type: text("type").notNull(), // github_star, linkedin_connection, youtube_video, etc.
  metadata: jsonb("metadata"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const calendarSlots = pgTable("calendar_slots", {
  id: serial("id").primaryKey(),
  date: text("date").notNull(),
  time: text("time").notNull(),
  isAvailable: boolean("is_available").default(true),
  title: text("title"),
  description: text("description"),
});

// Insert schemas
export const insertUserSchema = createInsertSchema(users).omit({
  id: true,
  createdAt: true,
});

export const insertMessageSchema = createInsertSchema(messages).omit({
  id: true,
  createdAt: true,
});

export const insertKnowledgeItemSchema = createInsertSchema(knowledgeItems).omit({
  id: true,
  updatedAt: true,
});

export const insertCalendarSlotSchema = createInsertSchema(calendarSlots).omit({
  id: true,
});

// Types
export type User = typeof users.$inferSelect;
export type InsertUser = z.infer<typeof insertUserSchema>;
export type Message = typeof messages.$inferSelect;
export type InsertMessage = z.infer<typeof insertMessageSchema>;
export type SocialStats = typeof socialStats.$inferSelect;
export type KnowledgeItem = typeof knowledgeItems.$inferSelect;
export type InsertKnowledgeItem = z.infer<typeof insertKnowledgeItemSchema>;
export type RecentActivity = typeof recentActivity.$inferSelect;
export type CalendarSlot = typeof calendarSlots.$inferSelect;
export type InsertCalendarSlot = z.infer<typeof insertCalendarSlotSchema>;
