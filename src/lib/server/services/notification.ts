import { getDB } from "../db/index.ts";
import { notifications } from "../db/schema.ts";
const db=getDB()
const Notifications=() => {
    const api= {
            
            insert: async (title: string, content: string,created_at: Date) => {
                // Implement the logic to send a notification here
                await db.insert(notifications).values({ title, content, created_at })
            }
    }
    return api
}
await Notifications().insert("x3timer.dev is now live!", "Hi, I'm the developer of x3timer! This is a timer app, but not an ordinary one. It helps you use your time more efficiently by running at 3x normal speed. I'm planning to add more features soon.", new Date());