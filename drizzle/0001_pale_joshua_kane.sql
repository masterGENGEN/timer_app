CREATE TABLE "x3sche"."likes" (
	"id" serial PRIMARY KEY NOT NULL,
	"visitor_id" text NOT NULL,
	"created_at" timestamp with time zone NOT NULL,
	CONSTRAINT "likes_visitor_id_unique" UNIQUE("visitor_id")
);
