// export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> })
// 1. Check: !isAdmin -> 401. const { id } = await params. Number(id) is NaN -> 400.
//    Body: z.object({ status: z.enum(["received", "ready", "completed"]) }).safeParse(...)
//    fails -> 400


import { db } from "@/db";
import { orders } from "@/db/schema";
import { isAdmin } from "@/lib/auth";
import { eq } from "drizzle-orm";
import z from "zod";

const statusSchema = z.object({
    status:z.enum(["received", "ready", "completed"])
})

export async function PATCH(request:Request,{params}:{params:Promise<{id:string}>}){
    if(!isAdmin(request)){
     return Response.json({error:"Not authorized"},{status:401})
    }
    const {id} = await params
    const orderId = Number(id)

    if(isNaN(orderId)){
       return Response.json({error:"Id is invalid"},{status:400})
    }
    let body:unknown
    try {
         body = await request.json()
        
    } catch (error) {
        console.error(error)
       return Response.json({error:"Request cannot found"},{status:400})
        
    }
    
    const parsed = statusSchema.safeParse(body)

    if(!parsed.success){
        return Response.json({ error: "Status must be received, ready or completed" }, { status: 400 });
    }

    const {status} = parsed.data


    // 2. Save: db.update(orders).set({ status }).where(eq(orders.id, orderId)).returning()
// 3. empty list returned -> 404 "Order not found"   (Missing)
// 4. Reply: the updated order (first item of the list)
// catch around the update -> console.error + 500
try {
    const lastId = await db.update(orders).set({status}).where(eq(orders.id,orderId)).returning()
    if(lastId.length === 0){
        return Response.json({ error: "Order not found" }, { status: 404 });
    }
    return Response.json(lastId[0])

   
} catch (error) {
    console.error(error)
    return Response.json({ error: "Could not update the order" }, { status: 500 });

    
}


}