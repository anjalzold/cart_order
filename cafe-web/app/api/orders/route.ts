// app/api/orders/route.ts
import { desc, eq, inArray, Or } from "drizzle-orm";
import { db } from "@/db";
import { menu, orders, orderItems,MenuItem, Order, OrderItem } from "@/db/schema";
import z from "zod";
import { isAdmin } from "@/lib/auth";
// + z and the orderSchema above

const OrderSchema = z.object({
    customer: z.string().trim().min(1),
    tableNumber:z.number().int().min(1),
    items: z.array(z.object({
        id:z.number().int(),
        qty:z.number().int().min(1),
    })).min(1)
})



export async function GET(request:Request){
    if(!(await isAdmin())){
       return Response.json({error:"Not Authorized"},{status:401})
    }
    try {
        const orderList:Order[] =await db.select().from(orders).orderBy(desc(orders.id))

        const allLines =await db.select({ orderId: orderItems.orderId, name: menu.name,qty: orderItems.qty, unitPrice: orderItems.unitPrice}).from(orderItems).innerJoin(menu,eq(menu.id,orderItems.menuId))

        const result = orderList.map(order=>({...order,items:allLines.filter(line=>line.orderId === order.id)}))

        return Response.json(result)
        
    } catch (error) {
        console.error(error)
        return Response.json({error:"Cannot connect to the server"},{status:500})
         
    }
}

// export async function GET(request: Request)
// 1. Check: !isAdmin(request) -> 401 Not authorized
// 2. Fetch (inside try, catch -> console.error + 500):
//    a) all orders, newest first: db.select().from(orders).orderBy(desc(orders.id))
//    b) ALL order lines with names, in ONE query:
//       db.select({ orderId: orderItems.orderId, name: menu.name,
//                   qty: orderItems.qty, unitPrice: orderItems.unitPrice })
//         .from(orderItems).innerJoin(menu, eq(menu.id, orderItems.menuId))
// 3. Calculate: orderList.map(order => ({ ...order,
//       items: allLines.filter(line => line.orderId === order.id) }))
// 4. Reply: Response.json(result)

export async function POST(request: Request) {
    let body: unknown
    try {
        body = await request.json()

    } catch (error) {
        return Response.json({error:"Body must be valid json"},{status:400}) 
    }
    const result = OrderSchema.safeParse(body)
    if(!result.success){
        return Response.json({error:"Invalid Order"},{status:400})
    }
    const {customer,items,tableNumber} =  result.data

    let rows:MenuItem[]; 
    const ids = items.map(item=>item.id)
    try{
        rows =await db.select().from(menu).where(inArray(menu.id,ids))
    }catch(error){
        console.error(error);
        return Response.json({ error: "Could not load menu prices" }, { status: 500 });
    }
    const lines:{menuId:number,qty:number,unitPrice:number}[] = []
    let total = 0 
    for(const item of items){
        const row = rows.find(r => r.id===item.id)
        if(!row){
         return Response.json({error:"Items Not Found"},{status:400})
        }
        total += item.qty * row.price
        lines.push({menuId:item.id,qty:item.qty,unitPrice:row.price})
    }
    let order:Order
    try {
         order = await db.transaction(async (tx)=>{
            const [created] = await tx.insert(orders).values({customer,total,tableNumber}).returning()

            await tx.insert(orderItems).values(lines.map(line=>({orderId:created.id,...line})))
            return created
        })
        
    } catch (error) {
        console.error("Failed" + error)
        return Response.json({error:"Failed"},{status:500})
    }
   return  Response.json({...order,items:lines},{status:201})


    // 4. SAVE: try { const order = await db.transaction(async (tx) => {
//      - insert the order: await tx.insert(orders).values({ customer, total }).returning()
//        .returning() gives back the saved row(s) as a list, so take the first: const [created] = ...
//      - insert all the lines in ONE call:
//        await tx.insert(orderItems).values(lines.map(line => ({ orderId: created.id, ...line })))
//      - return created
//    }) } catch -> console.error + 500   (Failed)
// 5. REPLY: Response.json({ ...order, items: lines }, { status: 201 })


  //    (hint: result.error.issues[0] has a path and a message)   (Wrong)

  }


  // 3. collect the ids from the items, then read the menu rows in ONE query:
  //    db.select().from(menu).where(inArray(menu.id, ids))
  // 4. any item id with no menu row -> 400 "Item X not found"
  // 5. total = the sum of price * qty, using the DATABASE prices, never the client's
  // 6. try: await db.transaction(async (tx) => { ... }) that
  //      - inserts the order and gets its id back with .returning({ id: orders.id })
  //      - inserts all the lines (one insert call with an array of values)
  // 7. return Response.json({ id, customer, total, status: "received" }, { status: 201 })

