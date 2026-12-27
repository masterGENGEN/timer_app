import { pgSchema, serial, text, timestamp, } from "drizzle-orm/pg-core";

export const x3sche=pgSchema("x3sche");

export const notifications = x3sche.table("notifications", {
    id: serial("id").primaryKey(),
    title: text("title").notNull(),
    content: text("content").notNull(),
    created_at: timestamp("created_at")// fix to timestamp with time zone

})

export const likes = x3sche.table("likes", {
    id: serial("id").primaryKey(),
    visitor_id: text("visitor_id").notNull().unique(),
    created_at: timestamp("created_at",{ withTimezone: true }).notNull(),
})