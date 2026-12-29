// export function isAdmin(request: Request): boolean
// 1. read process.env.ADMIN_PASSWORD
// 2. if it is missing/empty -> return false   (nobody gets in if it isn't set up)
// 3. return request.headers.get("x-admin-password") === adminPassword

import { db } from "@/db";
import { sessions } from "@/db/schema";
import { and, eq, gt } from "drizzle-orm";
import { io } from "next/cache";
import { cookies } from "next/headers"

export async function isAdmin():Promise<boolean>{
    const id = (await cookies()).get("sessions")?.value;
    if(!id) return false
    await io()
const rows = await db.select().from(sessions).where(and(eq(sessions.id,id),gt(sessions.expiresAt,new Date())))
return rows.length >0
}