
import { sql } from "drizzle-orm";

import {
  pgEnum,
  pgTable,
  uuid,
  varchar,
  timestamp,
  uniqueIndex,
  text,
  numeric,
  integer,
  check,
} from "drizzle-orm/pg-core";

// ============================================
// ENUMS
// ============================================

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

export const donorBusinessTypeEnum = pgEnum(
  "donor_business_type",
  [
    "RESTAURANT",
    "HOTEL",
    "GROCERY_STORE",
    "CATERER",
    "FOOD_MANUFACTURER",
    "OTHER",
  ],
);

// ============================================
// USERS TABLE
// ============================================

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

// ============================================
// ORGANIZATIONS TABLE
// ============================================

export const organizations = pgTable(
  "organizations",
  {
    id: uuid("id").defaultRandom().primaryKey(),

    userId: uuid("user_id")
      .notNull()
      .unique()
      .references(() => users.id, {
        onDelete: "cascade",
      }),

    name: varchar("name", { length: 150 }).notNull(),

    description: text("description"),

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
);

// ============================================
// DONOR PROFILES TABLE
// ============================================

export const donorProfiles = pgTable(
  "donor_profiles",
  {
    id: uuid("id").defaultRandom().primaryKey(),

    organizationId: uuid("organization_id")
      .notNull()
      .unique()
      .references(() => organizations.id, {
        onDelete: "cascade",
      }),

    businessType: donorBusinessTypeEnum("business_type").notNull(),

    contactPhone: varchar("contact_phone", {
      length: 20,
    }).notNull(),

    averageDailyCapacity: numeric("average_daily_capacity", {
      precision: 10,
      scale: 2,
    })
      .notNull()
      .default("0"),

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
    check(
      "donor_profiles_capacity_non_negative",
      sql`${table.averageDailyCapacity} >= 0`,
    ),
  ],
);

// ============================================
// NGO PROFILES TABLE
// ============================================

export const ngoProfiles = pgTable(
  "ngo_profiles",
  {
    id: uuid("id").defaultRandom().primaryKey(),

    organizationId: uuid("organization_id")
      .notNull()
      .unique()
      .references(() => organizations.id, {
        onDelete: "cascade",
      }),

    registrationNumber: varchar("registration_number", {
      length: 100,
    }).notNull(),

    contactPhone: varchar("contact_phone", {
      length: 20,
    }).notNull(),

    beneficiaryCount: integer("beneficiary_count")
      .notNull()
      .default(0),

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
    check(
      "ngo_profiles_beneficiary_count_non_negative",
      sql`${table.beneficiaryCount} >= 0`,
    ),
  ],
);

// ============================================
// TYPES
// ============================================

export type User = typeof users.$inferSelect;
export type NewUser = typeof users.$inferInsert;

export type Organization = typeof organizations.$inferSelect;
export type NewOrganization = typeof organizations.$inferInsert;

export type DonorProfile = typeof donorProfiles.$inferSelect;
export type NewDonorProfile = typeof donorProfiles.$inferInsert;

export type NgoProfile = typeof ngoProfiles.$inferSelect;
export type NewNgoProfile = typeof ngoProfiles.$inferInsert;
