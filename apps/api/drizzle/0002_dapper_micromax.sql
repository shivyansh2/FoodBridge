CREATE TYPE "public"."donor_business_type" AS ENUM('RESTAURANT', 'HOTEL', 'GROCERY_STORE', 'CATERER', 'FOOD_MANUFACTURER', 'OTHER');--> statement-breakpoint
CREATE TABLE "donor_profiles" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"organization_id" uuid NOT NULL,
	"business_type" "donor_business_type" NOT NULL,
	"contact_phone" varchar(20) NOT NULL,
	"average_daily_capacity" numeric(10, 2) DEFAULT '0' NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "donor_profiles_organization_id_unique" UNIQUE("organization_id"),
	CONSTRAINT "donor_profiles_capacity_non_negative" CHECK ("donor_profiles"."average_daily_capacity" >= 0)
);
--> statement-breakpoint
ALTER TABLE "donor_profiles" ADD CONSTRAINT "donor_profiles_organization_id_organizations_id_fk" FOREIGN KEY ("organization_id") REFERENCES "public"."organizations"("id") ON DELETE cascade ON UPDATE no action;