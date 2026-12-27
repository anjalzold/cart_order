// app/api/menu/route.ts
// 1. import db (from your db folder) and the menu table
// 2. export async function GET()
// 3. inside try: read all rows with db.select().from(menu), and return them
//    with Response.json(...)
// 4. catch: console.error(error) and return
//    Response.json({ error: "Could not load the menu" }, { status: 500 })

import { db } from "@/db";
import { menu } from "@/db/schema";

export async function GET(){
    try{
        const rows = await db.select().from(menu)
        return Response.json(rows)

    }catch(error){
        console.error("Failed to fetch menu:", error);
                return Response.json({error:"Could not load the menu"},{status:500})
    }
}