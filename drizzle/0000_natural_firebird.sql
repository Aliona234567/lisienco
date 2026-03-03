CREATE TYPE "public"."season" AS ENUM('sumer', 'autumn', 'string', 'winter');--> statement-breakpoint
CREATE TABLE "items" (
	"id" varchar(255) PRIMARY KEY NOT NULL,
	"is_deleted" boolean DEFAULT false,
	"creacted_at" timestamp DEFAULT now(),
	"name" varchar(255) NOT NULL,
	"photoIds" varchar(255)[],
	"season" "season",
	"descripcion" text,
	"brand" varchar(255) NOT NULL,
	"zadie" varchar(255) NOT NULL,
	"desiners" varchar(255) NOT NULL
);
--> statement-breakpoint
CREATE TABLE "brand" (
	"id" varchar(255) PRIMARY KEY NOT NULL,
	"is_deleted" boolean DEFAULT false,
	"creacted_at" timestamp DEFAULT now(),
	"name" varchar(255) NOT NULL,
	"photoId" varchar(255)
);
--> statement-breakpoint
CREATE TABLE "zadie" (
	"id" varchar(255) PRIMARY KEY NOT NULL,
	"is_deleted" boolean DEFAULT false,
	"creacted_at" timestamp DEFAULT now(),
	"name" varchar(255) NOT NULL,
	"descripcion" text
);
--> statement-breakpoint
CREATE TABLE "desiners" (
	"id" varchar(255) PRIMARY KEY NOT NULL,
	"is_deleted" boolean DEFAULT false,
	"creacted_at" timestamp DEFAULT now(),
	"name" varchar(255) NOT NULL,
	"photoIds" varchar(255)[],
	"descripcion" text
);
--> statement-breakpoint
ALTER TABLE "items" ADD CONSTRAINT "items_brand_brand_id_fk" FOREIGN KEY ("brand") REFERENCES "public"."brand"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "items" ADD CONSTRAINT "items_zadie_zadie_id_fk" FOREIGN KEY ("zadie") REFERENCES "public"."zadie"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "items" ADD CONSTRAINT "items_desiners_desiners_id_fk" FOREIGN KEY ("desiners") REFERENCES "public"."desiners"("id") ON DELETE no action ON UPDATE no action;