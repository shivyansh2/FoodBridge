
import { pgEnum ,pgTable,
  uuid,
  varchar,
  timestamp,
  uniqueIndex, } from "drizzle-orm/pg-core";

export const userRoleEnum = pgEnum("user_role", [
  "DONOR",
  "NGO",
  "VOLUNTEER",
  "ADMIN",
]);

export const accountStatusEnum = pgEnum("account_status", [
  "PENDING_VERIFICATION",
  "ACTIVE",
  "SUSPENDED",
  "DEACTIVATED",
]);

export const users = pgTable(
  "users",
  {
    id: uuid("id").defaultRandom().primaryKey(),

    email: varchar("email", { length: 255 }).notNull(),

    passwordHash: varchar("password_hash", {
      length: 255,
    }).notNull(),

    firstName: varchar("first_name", {
      length: 100,
    }).notNull(),

    lastName: varchar("last_name", {
      length: 100,
    }).notNull(),

    role: userRoleEnum("role").notNull(),

    status: accountStatusEnum("status")
      .notNull()
      .default("PENDING_VERIFICATION"),

    createdAt: timestamp("created_at", {
      withTimezone: true,
    })
      .notNull()
      .defaultNow(),

    updatedAt: timestamp("updated_at", {
      withTimezone: true,
    })
      .notNull()
      .defaultNow(),
  },
  (table) => [
    uniqueIndex("users_email_unique").on(table.email),
  ],
);

export type User = typeof users.$inferSelect;
export type NewUser = typeof users.$inferInsert;