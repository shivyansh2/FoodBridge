CREATE TABLE "ngo_profiles" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"organization_id" uuid NOT NULL,
	"registration_number" varchar(100) NOT NULL,
	"contact_phone" varchar(20) NOT NULL,
	"beneficiary_count" integer DEFAULT 0 NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "ngo_profiles_organization_id_unique" UNIQUE("organization_id"),
	CONSTRAINT "ngo_profiles_beneficiary_count_non_negative" CHECK ("ngo_profiles"."beneficiary_count" >= 0)
);
--> statement-breakpoint
ALTER TABLE "ngo_profiles" ADD CONSTRAINT "ngo_profiles_organization_id_organizations_id_fk" FOREIGN KEY ("organization_id") REFERENCES "public"."organizations"("id") ON DELETE cascade ON UPDATE no action;