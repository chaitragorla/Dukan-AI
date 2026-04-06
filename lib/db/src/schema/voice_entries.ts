import { pgTable, serial, text, numeric, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const voiceEntriesTable = pgTable("voice_entries", {
  id: serial("id").primaryKey(),
  item: text("item").notNull(),
  qty: numeric("qty", { precision: 10, scale: 2 }).notNull(),
  unit: text("unit").notNull().default("kg"),
  price: numeric("price", { precision: 10, scale: 2 }).notNull(),
  total: numeric("total", { precision: 10, scale: 2 }).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertVoiceEntrySchema = createInsertSchema(voiceEntriesTable).omit({ id: true, createdAt: true });
export type InsertVoiceEntry = z.infer<typeof insertVoiceEntrySchema>;
export type VoiceEntry = typeof voiceEntriesTable.$inferSelect;
