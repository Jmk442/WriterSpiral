import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
  plan: text("plan").notNull().default("free"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const versions = pgTable("versions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id),
  title: text("title").notNull(),
  content: text("content").notNull(),
  filename: text("filename").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const chapters = pgTable("chapters", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id),
  title: text("title").notNull(),
  content: text("content").notNull(),
  wordCount: integer("word_count").default(0),
  status: text("status").notNull().default("pending"),
  orderIndex: integer("order_index").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const usage = pgTable("usage", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id),
  rewritesUsed: integer("rewrites_used").default(0),
  versionsSaved: integer("versions_saved").default(0),
  lastReset: timestamp("last_reset").defaultNow(),
});

export const chapterLogs = pgTable("chapter_logs", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id),
  action: text("action").notNull(), // "reorder", "create", "delete", "update"
  chapterId: varchar("chapter_id").references(() => chapters.id),
  oldPosition: integer("old_position"),
  newPosition: integer("new_position"),
  details: text("details"), // JSON string with additional details
  timestamp: timestamp("timestamp").defaultNow(),
});

export const storyCharacters = pgTable("story_characters", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id),
  name: text("name").notNull(),
  relationship: text("relationship").notNull(),
  description: text("description").notNull().default(""),
  personality: text("personality").notNull().default(""),
  memories: text("memories").notNull().default(""),
  significance: text("significance").notNull().default(""),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const storyMemories = pgTable("story_memories", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id),
  title: text("title").notNull(),
  type: text("type").notNull().default("experience"), // "place", "time", "experience", "person"
  description: text("description").notNull(),
  details: text("details").notNull().default(""),
  emotions: text("emotions").notNull().default(""),
  significance: text("significance").notNull().default(""),
  quickNotes: text("quick_notes").notNull().default(""),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const podcastEpisodes = pgTable("podcast_episodes", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id),
  chapterId: varchar("chapter_id").references(() => chapters.id),
  chapterTitle: text("chapter_title").notNull(),
  title: text("title").notNull(),
  format: text("format").notNull(), // "conversation", "interview", "narrative", "panel"
  hostVoices: text("host_voices").notNull(), // JSON array of voice IDs
  script: text("script").notNull().default(""),
  audioUrl: text("audio_url"),
  duration: integer("duration"), // in seconds
  status: text("status").notNull().default("draft"), // "draft", "generating", "ready", "error"
  customPrompt: text("custom_prompt"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export const insertVersionSchema = createInsertSchema(versions).omit({
  id: true,
  createdAt: true,
});

export const insertChapterSchema = createInsertSchema(chapters).omit({
  id: true,
  createdAt: true,
});

export const insertUsageSchema = createInsertSchema(usage).omit({
  id: true,
  lastReset: true,
});

export const insertChapterLogSchema = createInsertSchema(chapterLogs).omit({
  id: true,
  timestamp: true,
});

export const insertStoryCharacterSchema = createInsertSchema(storyCharacters).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertStoryMemorySchema = createInsertSchema(storyMemories).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertPodcastEpisodeSchema = createInsertSchema(podcastEpisodes).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type InsertVersion = z.infer<typeof insertVersionSchema>;
export type Version = typeof versions.$inferSelect;
export type InsertChapter = z.infer<typeof insertChapterSchema>;
export type Chapter = typeof chapters.$inferSelect;
export type InsertUsage = z.infer<typeof insertUsageSchema>;
export type Usage = typeof usage.$inferSelect;
export type InsertChapterLog = z.infer<typeof insertChapterLogSchema>;
export type ChapterLog = typeof chapterLogs.$inferSelect;
export type InsertStoryCharacter = z.infer<typeof insertStoryCharacterSchema>;
export type StoryCharacter = typeof storyCharacters.$inferSelect;
export type InsertStoryMemory = z.infer<typeof insertStoryMemorySchema>;
export type StoryMemory = typeof storyMemories.$inferSelect;
export type InsertPodcastEpisode = z.infer<typeof insertPodcastEpisodeSchema>;
export type PodcastEpisode = typeof podcastEpisodes.$inferSelect;
