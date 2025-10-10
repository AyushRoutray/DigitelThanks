import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, decimal, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Account Schema
export const accounts = pgTable("accounts", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  accountNumber: text("account_number").notNull(),
  balance: decimal("balance", { precision: 10, scale: 2 }).notNull(),
  accountType: text("account_type").notNull(),
});

export const insertAccountSchema = createInsertSchema(accounts).omit({
  id: true,
});

export type InsertAccount = z.infer<typeof insertAccountSchema>;
export type Account = typeof accounts.$inferSelect;

// Service Schema
export const services = pgTable("services", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  description: text("description"),
  icon: text("icon").notNull(),
  category: text("category").notNull(),
  isActive: boolean("is_active").default(true),
});

export const insertServiceSchema = createInsertSchema(services).omit({
  id: true,
});

export type InsertService = z.infer<typeof insertServiceSchema>;
export type Service = typeof services.$inferSelect;

// Product Schema
export const products = pgTable("products", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  description: text("description"),
  price: decimal("price", { precision: 10, scale: 2 }),
  discount: decimal("discount", { precision: 10, scale: 2 }),
  category: text("category").notNull(),
  icon: text("icon").notNull(),
  badge: text("badge"),
  badgeColor: text("badge_color"),
});

export const insertProductSchema = createInsertSchema(products).omit({
  id: true,
});

export type InsertProduct = z.infer<typeof insertProductSchema>;
export type Product = typeof products.$inferSelect;

// Reward Schema
export const rewards = pgTable("rewards", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  code: text("code").notNull(),
  title: text("title").notNull(),
  amount: decimal("amount", { precision: 10, scale: 2 }).notNull(),
  description: text("description"),
  icon: text("icon"),
});

export const insertRewardSchema = createInsertSchema(rewards).omit({
  id: true,
});

export type InsertReward = z.infer<typeof insertRewardSchema>;
export type Reward = typeof rewards.$inferSelect;

// Cashback Offer Schema
export const cashbackOffers = pgTable("cashback_offers", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  fromAmount: decimal("from_amount", { precision: 10, scale: 2 }).notNull(),
  toAmount: decimal("to_amount", { precision: 10, scale: 2 }).notNull(),
  icon: text("icon"),
  bgColor: text("bg_color"),
});

export const insertCashbackOfferSchema = createInsertSchema(cashbackOffers).omit({
  id: true,
});

export type InsertCashbackOffer = z.infer<typeof insertCashbackOfferSchema>;
export type CashbackOffer = typeof cashbackOffers.$inferSelect;

// EMI Card Schema
export const emiCards = pgTable("emi_cards", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  description: text("description").notNull(),
  icon: text("icon"),
});

export const insertEmiCardSchema = createInsertSchema(emiCards).omit({
  id: true,
});

export type InsertEmiCard = z.infer<typeof insertEmiCardSchema>;
export type EmiCard = typeof emiCards.$inferSelect;

// Service Status Schema
export const serviceStatus = pgTable("service_status", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  count: integer("count").notNull(),
  status: text("status").notNull(),
  actionDue: boolean("action_due").default(false),
});

export const insertServiceStatusSchema = createInsertSchema(serviceStatus).omit({
  id: true,
});

export type InsertServiceStatus = z.infer<typeof insertServiceStatusSchema>;
export type ServiceStatus = typeof serviceStatus.$inferSelect;
