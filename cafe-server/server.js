// const express = require("express");
// const app = express();

// const menu = [
//   { id: 1, name: "Latte", price: 200 },
//   { id: 2, name: "Tea", price: 100 },
//   { id: 3, name: "Brownie", price: 150 },
// ];

// app.get("/menu", (req, res) => {
//   res.json(menu);
// });

// app.get("/menu/:id", (req, res) => {
//   const item = menu.find(m => m.id === Number(req.params.id));
//   if (!item) {
//     return res.status(404).json({ error: "Item not found" });
//   }
//   res.json(item);
// });

// app.get("/menu/under/:price",(req,res)=>{
//     const price = menu.filter(items=>items.price < Number(req.params.price))
//     if(!req.params.price){
//         return res.status(404).json({error:"There is no Price"})
//     }
//     console.log(price)
//     res.json(price)
// })

// app.use(express.json()); // lets Express read JSON sent by the client

// const orders = [];

// app.post("/orders", (req, res) => {
//   const { customer, items } = req.body;

//   if (!customer || !Array.isArray(items) || items.length === 0) {
//     return res.status(400).json({ error: "customer and items are required" });
//   }
//   let total = 0;

//   for(const item of items){
//     const menuItem = menu.find(m=>m.id === item.id);
//     if(!menuItem){
//       return res.status(400).json({error:`Item ${item.id} not found`})
//     }
//     if(!Number.isInteger(item.qty) || item.qty < 1){
//       return res.status(400).json({error:`the quantity must be more than 1`})
//     }
//     total += menuItem.price * item.qty;
//   }
//   const order = { id: orders.length + 1, customer, items, status: "received",total:total };
//   orders.push(order);
//   res.status(201).json(order);
// });


// app.get("/orders", (req, res) => {
//   res.json(orders);
// });

// app.listen(3000, () => {
//   console.log("Server running on http://localhost:3000");
// });

const express = require("express");
const { DatabaseSync } = require("node:sqlite");

const app = express();
app.use(express.json());
app.use(express.static("public"));
const db = new DatabaseSync("cafe.db");

db.exec(`
  CREATE TABLE IF NOT EXISTS orders (
    id INTEGER PRIMARY KEY,
    customer TEXT NOT NULL,
    total INTEGER NOT NULL,
    status TEXT NOT NULL DEFAULT 'received'
  )
`);

db.exec(`
  CREATE TABLE IF NOT EXISTS order_items (
    id INTEGER PRIMARY KEY,
    order_id INTEGER NOT NULL REFERENCES orders(id),
    menu_id INTEGER NOT NULL REFERENCES menu(id),
    qty INTEGER NOT NULL,
    unit_price INTEGER NOT NULL
  )
`);

app.get("/menu", (req, res) => {
  res.json(db.prepare("SELECT * FROM menu").all());
});

app.get("/menu/:id", (req, res) => {
  const item = db.prepare("SELECT * FROM menu WHERE id = ?").get(Number(req.params.id));
  if (!item) return res.status(404).json({ error: "Item not found" });
  res.json(item);
});



// app.post("/orders", (req, res) => {
//   const {customer, items} = req.params;

//   // 1. get customer and items from the request body

//   if(!customer || items.length === 0){
//     return res.status(400).json({error:"There is no customer and items"})
//   }
//   const lines = [];
//   let total = 0;

//   for(const item of items){
//     const menuItem = db.prepare("select price from menu where id = ?").get(item.id);
//     if(!menuItem){
//       return res.status(400).json({error:"Item not found"})
//     }
//     total += menuItem * item.qty
//     lines.push({menuId: item.id, customer:customer, qty:item.qty,price:menuItem}) 
//     // i looked at the upper side for filling this lines line as i forgot what item i need to push 
//     db.exec("begin")
//     try{
//       const result = db.prepare("insert into order(customer,total) values (?,?)" ).run(customer,total);
//       const lastInsertId = Number(result.lastInsertRowid)
//       const insertLine = db.prepare("insert into order_items(order_id,menu_id,qty,unit_price) values(?,?,?,?) ")
//       for (const line of lines){
//         insertLine.run(lastInsertId,line.menuId,line.qty,line.price)
//       }
//       db.exec("commit")



//     }catch(error){
//       res.status(500).json({error:"Can't save the order"})
//       db.exec("rollback")

//     }

//   }
//   // 2. if customer is missing or items is empty, send a 400 error
//   // 3. make an empty array called lines and a variable total starting at 0
//   // 4. loop through items: look up each price in the database,
//   //    send a 400 if the item doesn't exist, then add to lines and to total

//   // 5. BEGIN, save the order, save each line, COMMIT (we'll do this together after)
// });

// app.post("/orders", (req, res) => {
//   const { customer, items } = req.body;
//   if (!customer || !Array.isArray(items) || items.length === 0) {
//     return res.status(400).json({ error: "customer and items are required" });
//   }

//   const lines = [];
// let total = 0;
// for (const item of items) {
//   const menuItem = db.prepare("SELECT price FROM menu WHERE id = ?").get(item.id);
//   if (!menuItem) return res.status(400).json({ error: `Item ${item.id} not found` });
//   if (!Number.isInteger(item.qty) || item.qty < 1) {
//     return res.status(400).json({ error: "qty must be a whole number, at least 1" });
//   }
//   lines.push({ menuId: item.id, qty: item.qty, price: menuItem.price });
//   total += menuItem.price * item.qty;
// }
// db.exec("BEGIN");
// try {
//   const result = db.prepare("INSERT INTO orders (customer, total) VALUES (?, ?)").run(customer, total);
//   const orderId = Number(result.lastInsertRowid);
//   const insertLine = db.prepare(
//     "INSERT INTO order_items (order_id, menu_id, qty, unit_price) VALUES (?, ?, ?, ?)"
//   );
//   for (const line of lines) insertLine.run(orderId, line.menuId, line.qty, line.price);
//   db.exec("COMMIT");
//   res.status(201).json({ id: orderId, customer, total, status: "received", items: lines });
// } catch (error) {
//   db.exec("ROLLBACK");
//   console.error(error);
//   res.status(500).json({ error: "Could not save order" });
// }
// });


// GET /orders
// 1. read all orders, newest first (ORDER BY id DESC)
// 2. for each order, run a second query: the JOIN from /orders/:id
//    (name, qty, unit_price where order_id = that order's id)
// 3. send back each order together with its items: { ...order, items }
// 4. wrap it in try/catch -> console.error + 500   (Failed)

app.get("/orders",requireAdmin, (req, res) => {
    try{
      const lines = db.prepare("SELECT * FROM orders order by id desc").all();
      const itemQuery =  db.prepare(`select menu.name,order_items.qty,order_items.unit_price from order_items join menu on menu.id = order_items.menu_id where order_items.order_id = ?`)
      const result = lines.map(order=>({...order,items:itemQuery.all(order.id)}))
      res.status(200).json(result)
    }catch(error){
      console.error(error)
      res.status(500).json({ error: "Could not load orders" });
    }
  });

app.get("/orders/:id", requireAdmin, (req, res) => {
  const id = Number(req.params.id);
  const order = db.prepare("SELECT * FROM orders WHERE id = ?").get(id);
  if (!order) return res.status(404).json({ error: "Order not found" });

  const items = db.prepare(`
    SELECT menu.name, order_items.qty, order_items.unit_price
    FROM order_items
    JOIN menu ON menu.id = order_items.menu_id
    WHERE order_items.order_id = ?
  `).all(id);

("select menu.name, sum(order_items.qty) from order_items join menu on menu.id = order_items.menu_id where order_items.order_id = ? group by order_items.qty order by order_items.qty desc")

  res.json({ ...order, items });
});


app.post("/orders", (req, res) => {
  const { customer, items } = req.body;

  if (!customer || !Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ error: "customer and items are required" });
  }

  const lines = [];
  let total = 0;

  for (const item of items) {
    const menuItem = db.prepare("SELECT price FROM menu WHERE id = ?").get(item.id);
    if (!menuItem) {
      return res.status(400).json({ error: `Item ${item.id} not found` });
    }
    if (!Number.isInteger(item.qty) || item.qty < 1) {
      return res.status(400).json({ error: "qty must be a whole number, at least 1" });
    }
    total += menuItem.price * item.qty;
    lines.push({ menuId: item.id, qty: item.qty, price: menuItem.price });
  }
  // the loop is finished here, and nothing has been saved yet

  db.exec("BEGIN");
  try {
    const result = db.prepare("INSERT INTO orders (customer, total) VALUES (?, ?)").run(customer, total);
    const orderId = Number(result.lastInsertRowid);
    const insertLine = db.prepare(
      "INSERT INTO order_items (order_id, menu_id, qty, unit_price) VALUES (?, ?, ?, ?)"
    );
    for (const line of lines) {
      insertLine.run(orderId, line.menuId, line.qty, line.price);
    }
    db.exec("COMMIT");
    res.status(201).json({ id: orderId, customer, total, status: "received", items: lines });
  } catch (error) {
    db.exec("ROLLBACK");
    console.error(error);
    res.status(500).json({ error: "Can't save the order" });
  }
});


// PATCH /orders/:id      request body: { "status": "ready" }
// 1. id = Number(req.params.id). If it is NaN -> 400   (Wrong)
// 2. read status from req.body. The allowed values are
//    "received", "ready", "completed". Anything else -> 400   (Wrong)
// 3. UPDATE orders SET status = ? WHERE id = ?   (placeholders, and .run)
// 4. if result.changes is 0 -> 404   (Missing)
// 5. wrap step 3 in try/catch -> console.error + 500   (Failed)
// 6. on success, send back the updated order (SELECT it again)
app.patch("/orders/:id",requireAdmin,(req,res)=>{
  const id =Number(req.params.id)
  const allowed = ["received", "ready", "completed"];

  if(Number.isNaN(id)) return res.status(400).json({error:"The id is not valid use number"})
  if(!id){
   return res.status(400).json({error:`no valid ${id} found`})
  }
  const {status} = req.body ?? {}

  if(!allowed.includes(status)){
   return res.status(400).json({"error":"Send a valid status"})
  }
  try{
    const result = db.prepare(`update orders set status = ? where id = ?`).run(status,id)
    if(result.changes === 0){
      return res.status(404).json({ error: "Order not found" });

    }
    const order = db.prepare("select * from orders where id = ?").get(id)
    res.json(order)


  }catch(error){
    console.log(error)
    return res.status(500).json({error:"Cannot update the order"})
  }

})

// 1. password: const adminPassword = process.env.ADMIN_PASSWORD
//    if it is missing, log an error and stop the server (process.exit(1))
// 2. function requireAdmin(req, res, next):
//      read the header:  req.get("x-admin-password")
//      if it is not equal to adminPassword -> return res.status(401).json({ error: "Not authorized" })
//      otherwise call next()
// 3. add requireAdmin in front of these routes:
//      app.get("/orders", requireAdmin, (req, res) => { ... })
//    protect GET /orders, GET /orders/:id and PATCH /orders/:id.
//    leave GET /menu, GET /menu/:id and POST /orders public (customers use them)



const adminPassword = process.env.ADMIN_PASSWORD
if(!adminPassword){
  console.error("No Password in the env file")
  process.exit(1)
}
function requireAdmin(req,res,next){
  const sent = req.get("x-admin-password");
  if(sent !== adminPassword){
    return res.status(401).json({error:"Not Authorized"})
  }
  next()
}

app.listen(3000, () => console.log("Server running on http://localhost:3000"));



