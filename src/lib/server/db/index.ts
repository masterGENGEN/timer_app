// Make sure to install the 'postgres' package
import { drizzle } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';
import 'dotenv/config';
if (!process.env.DATABASE_URL) {
    throw new Error('DATABASE_URL is not defined');
}
const queryClient = postgres(process.env.DATABASE_URL, {
    ssl: false,
});

export const db = drizzle({ client: queryClient });

// const result = await db.execute('select 1');

