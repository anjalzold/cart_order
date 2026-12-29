import { sqliteTable, integer, text } from "drizzle-orm/sqlite-core";

export const menu = sqliteTable("menu", {
  id: integer().primaryKey({ autoIncrement: true }),
  name: text().notNull().unique(),
  price: integer().notNull(),
});

// orders: id (auto), customer (text, not null), total (integer, not null),
//         status (text, not null, default "received", allowed values:
//         "received" | "ready" | "completed")


export const orders = sqliteTable("orders",{
    id: integer().primaryKey({autoIncrement:true}),
    customer: text().notNull(),
    total: integer().notNull(),
    tableNumber: integer().notNull(),
    status: text("status",{enum:["received","ready","completed"]}).notNull().default("received")
})

// orderItems, table name "order_items": id (auto), orderId (integer, not null,
//         references orders.id), menuId (integer, not null, references menu.id),
//         qty (integer, not null), unitPrice (integer, not null)

export const orderItems = sqliteTable("order_items",{
    id: integer().primaryKey({autoIncrement:true}),
    orderId: integer().notNull().references(()=>orders.id),
    menuId: integer().notNull().references(()=>menu.id),
    qty: integer().notNull(),
    unitPrice:integer().notNull()
})

export const sessions = sqliteTable("sessions",{
  id:text().primaryKey(),
  expiresAt: integer({mode:"timestamp"}).notNull()

})

export type MenuItem =  typeof menu.$inferSelect
export type OrderItem = typeof orderItems.$inferSelect
export type Order = typeof orders.$inferSelect