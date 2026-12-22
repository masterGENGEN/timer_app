// Make sure to install the 'postgres' package
import { drizzle } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';
import 'dotenv/config';

let dbInstance: ReturnType<typeof drizzle> | undefined;

export function getDB(){
    if (!dbInstance) {
        if (!process.env.DATABASE_URL) {
            throw new Error('DATABASE_URL is not defined this message is from getDB function');
        }
        const queryClient = postgres(process.env.DATABASE_URL, {
            ssl: false,
            });
        dbInstance = drizzle({ client: queryClient });
    }
            return dbInstance
}


// const result = await db.execute('select 1');

