import { pgSchema, serial, text, timestamp } from "drizzle-orm/pg-core";

export const x3sche=pgSchema("x3sche");

export const notifications = x3sche.table("notifications", {
    id: serial("id").primaryKey(),
    title: text("title").notNull(),
    content: text("content").notNull(),
    created_at: timestamp("created_at")// fix to timestamp with time zone

})