import { count, eq, like } from "drizzle-orm"
import type { PageServerLoad } from "./$types"
import { likes } from "#lib/server/db/schema.js"
import { getDB } from "#lib/server/db/index.ts"
import { fail } from "@sveltejs/kit"
import { dev } from "$app/env"

const db=getDB()
export const load: PageServerLoad=async ({cookies})=>{
    // const result=[{id:1,visitor_id:"1234567890",created_at:new Date()}]
    let visitorId=cookies.get('like_visitor')
    if (!visitorId) {
        visitorId = crypto.randomUUID();
    
        cookies.set('like_visitor', visitorId, {
            path: '/',
            httpOnly: true,
            secure: !dev,
            sameSite: 'lax',
            maxAge: 60 * 60 * 24 * 365
        });
    }

    const [result, alreadyLiked]= await Promise.all([
        db.select({total: count()}).from(likes),
        visitorId? db.select().from(likes).where(eq(likes.visitor_id, visitorId)).limit(1) : []
    ])
    return {likes_count: result[0].total, alreadyLiked: alreadyLiked.length > 0}
}
export const actions={
    like:async({cookies})=>{
        const visitorId=cookies.get('like_visitor')
        if (!visitorId) {
            return fail(400, {
                message: 'Visitor ID not found'
            });
        }
        const result=await db.insert(likes).values({ visitor_id: visitorId, created_at: new Date }).onConflictDoNothing().returning({id: likes.id});
        return {success: true, alreadyLiked: result.length === 0}
    }
}