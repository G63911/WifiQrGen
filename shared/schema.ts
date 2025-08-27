import { sql } from "drizzle-orm";
import { pgTable, text, varchar, boolean, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const wifiConfigs = pgTable("wifi_configs", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  ssid: text("ssid").notNull(),
  password: text("password"),
  security: text("security").notNull().default("WPA"),
  hidden: boolean("hidden").notNull().default(false),
  createdAt: text("created_at").default(sql`NOW()`),
});

export const qrCustomizations = pgTable("qr_customizations", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  configId: varchar("config_id").references(() => wifiConfigs.id),
  foregroundColor: text("foreground_color").notNull().default("#000000"),
  backgroundColor: text("background_color").notNull().default("#ffffff"),
  size: integer("size").notNull().default(512),
  logoSize: integer("logo_size").notNull().default(15),
  errorCorrection: text("error_correction").notNull().default("M"),
  margin: integer("margin").notNull().default(4),
  format: text("format").notNull().default("png"),
});

export const insertWifiConfigSchema = createInsertSchema(wifiConfigs).omit({
  id: true,
  createdAt: true,
});

export const insertQrCustomizationSchema = createInsertSchema(qrCustomizations).omit({
  id: true,
});

export type InsertWifiConfig = z.infer<typeof insertWifiConfigSchema>;
export type WifiConfig = typeof wifiConfigs.$inferSelect;
export type InsertQrCustomization = z.infer<typeof insertQrCustomizationSchema>;
export type QrCustomization = typeof qrCustomizations.$inferSelect;
