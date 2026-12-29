import { db } from "@/db";
import { sessions } from "@/db/schema";
import { eq } from "drizzle-orm";
import { cookies } from "next/headers";

export async function POST(){
    const cookieStore = await cookies()
    const id = cookieStore.get("sessions")?.value
    try{
        if(id){
            await db.delete(sessions).where(eq(sessions.id,id))
        }
        cookieStore.delete("sessions")
        return Response.json({ok:true})
    }
    catch(error){
           console.error(error);
    return Response.json({ error: "Failed to log out" }, { status: 500 });
  
    }
}