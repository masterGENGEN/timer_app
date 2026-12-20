import { db } from "#lib/server/db/index.ts"
import { notifications } from "#lib/server/db/schema.ts"
import type { PageServerLoad } from "./$types"
import { desc } from "drizzle-orm";

export const load: PageServerLoad = async({setHeaders,cookies}) => {
    // const result=await db.select().from(notifications).orderBy(desc(notifications.created_at));
    const result=[{title:"x3timer.dev is now live!",content:"Hi, I'm the developer of x3timer! This is a timer app, but not an ordinary one. It helps you use your time more efficiently by running at 3x normal speed. I'm planning to add more features soon.",created_at:new Date()}]
    setHeaders({'cache-control': 'max-age=2880'})
    setHeaders({'neko': 'neko'})
    cookies.set('session_id', '1234567890', { path: '/', httpOnly: true, secure: true, sameSite: 'strict' })
    return {result}
} 