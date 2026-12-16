CREATE SCHEMA "x3sche";
--> statement-breakpoint
CREATE TABLE "x3sche"."notifications" (
	"id" serial PRIMARY KEY NOT NULL,
	"title" text NOT NULL,
	"content" text NOT NULL,
	"created_at" timestamp
);
