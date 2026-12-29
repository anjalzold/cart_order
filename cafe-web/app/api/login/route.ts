import { db } from "@/db"
import { sessions } from "@/db/schema"
import { cookies } from "next/headers"

export async function POST(request:Request){
    const {password} = await request.json()
    if(!process.env.ADMIN_PASSWORD || password !== process.env.ADMIN_PASSWORD){
        return Response.json({"error":"Wrong Password"},{status:401})

    }
    const id = crypto.randomUUID()
    const expiresAt = new Date(Date.now() +1000 * 60 * 60 * 24)

    try {
        await db.insert(sessions).values({id,expiresAt});

        (await cookies()).set("sessions",id,{
            httpOnly:true,
            secure:process.env.NODE_ENV === "production",
            sameSite:"lax",
            expires:expiresAt,
            path:"/"
        })
        return Response.json({ok:true})
        
        
    } catch (error) {
        console.error(error)
        return Response.json({error:"Cannot insert into the table"},{status:500})
        
    }

}