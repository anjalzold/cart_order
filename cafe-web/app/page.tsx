"use client";

import { useEffect, useState } from "react";

// 1. import useState and useEffect from "react"

import type { MenuItem } from "@/db/schema";

type CartItem = MenuItem & { qty: number };

type OrderLine = {
  id:number,
  qty:number,
}

type OrderResponse = { id: number; total: number; error?: string };



export default function Home() {
  // 2. state: menu ([]), cart ([]), customer (""), message ("")

  const [menu, setMenu] = useState<MenuItem[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [customer, setCustomer] = useState("");
  const [message, setMessage] = useState("");
  const [tableNumber,setTableNumber] = useState("")

  // 3. useEffect that runs once: fetch "/api/menu", check response.ok,
  //    setMenu with the JSON. try/catch -> setMessage on failure

  useEffect(() => {
    async function fetchMenu() {
      try {
        const response = await fetch("/api/menu");
        if (!response.ok) {
          throw new Error("Failed to fetch menu");
        }
        const data:MenuItem[] = await response.json();
        setMenu(data);
      } catch (error) {
        console.error(error);
        setMessage("Failed to fetch menu");
      }
    }
    fetchMenu();
  }, []);

  // 4. addToCart(menuItem): in the cart already -> setCart with a NEW array
  //    where that line has qty + 1. Not there -> setCart with the old lines
  //    plus a new line (qty 1)

  function addToCart(menuItem:MenuItem){
    const findItem = cart.find(line=>line.id===menuItem.id)
    if(findItem){
      setCart(
        cart.map(line=>line.id===menuItem.id ? {...line,qty:line.qty+1}:line)
      )
    }
    else{
      setCart(
        [...cart,{...menuItem,qty:1}]
      )
    }
  

  }













  // function addToCart(menuItem) {
  //   const exisitingItem = cart.find((line) => line.id === menuItem.id);
  //   if (exisitingItem) {
  //     setCart(
  //       cart.map((line) =>
  //         line.id === menuItem.id ? { ...line, qty: line.qty + 1 } : line
  //       )
  //     );
  //   } else {
  //     setCart([...cart, { ...menuItem, qty: 1 }]);
  //   }
  // }

  // 5. removeFromCart(id): setCart with a NEW array: qty - 1 for that line,
  //    then drop any line whose qty is 0

  function removeFromCart(id:number){
    setCart(
      cart.map(line=>(line.id===id ? {...line,qty:line.qty -1}:line))
      .filter(line=>line.qty>0)
    )
  }
















  // function removeFromCart(id) {
  //   setCart(
  //     cart
  //       .map((line) => (line.id === id ? { ...line, qty: line.qty - 1 } : line))
  //       .filter((line) => line.qty > 0)
  //   );
  // }

  
  // 6. total: a plain variable using reduce on cart (not state)
  const total = cart
    ? cart.reduce((acc, line) => acc + line.qty * line.price, 0)
    : 0;

  // 7. placeOrder(): same steps as before. items = cart.map to { id, qty }.
  //    POST to "/api/orders". Show the error or the success message.
  //    On success, setCart([]).
  async function placeOrder() {
    if (!customer.trim()) {
      setMessage("Please enter your name");
      return;
    }
    const items:OrderLine[] = cart.map((line) => ({ id: line.id, qty: line.qty }));
    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ customer,tableNumber:Number(tableNumber), items }),
      });
      const data:OrderResponse = await response.json();
      if (!response.ok) {
        setMessage(data.error || "Failed to place order");
        return;
      }
      setMessage("Order #" + data.id + " received! Total: " + data.total);
      setCart([]);
      setCustomer("");
      setTableNumber("")
    } catch (error) {
      console.log(error);
      setMessage("Failed to place order");
    }
  }

  // 8. return the JSX: heading, message, menu list with Add buttons,
  //    cart list with "-" buttons, total, name input, Place order button

  console.log(cart)
  return (
    <div className="min-h-screen bg-stone-100 py-10 px-4 text-stone-900">
      <div className="mx-auto max-w-4xl space-y-6">
        <div className="border-b border-stone-300 pb-4">
          <h1 className="text-3xl font-bold tracking-tight text-stone-950">
            Menu Item
          </h1>
          <h2 className="mt-1 text-sm font-medium text-stone-600">
            Your Order
          </h2>
        </div>

        {message && (
          <p className="rounded-lg border border-amber-300 bg-amber-50 px-4 py-3 text-sm font-medium text-amber-950">
            {message}
          </p>
        )}

        <div className="grid gap-6 md:grid-cols-2">
          {/* Menu List */}
          <div className="rounded-xl border border-stone-200 bg-white p-5 shadow-xs">
            <h2 className="mb-4 text-lg font-semibold text-stone-900">Menu</h2>
            {menu && menu.length > 0 ? (
              <ul className="divide-y divide-stone-200">
                {menu.map((item) => (
                  <li
                    key={item.id}
                    className="flex items-center justify-between py-3 first:pt-0 last:pb-0"
                  >
                    <span className="font-medium text-stone-800">
                      {item.name} -{" "}
                      <span className="text-stone-500">${item.price}</span>
                    </span>
                    <button
                      onClick={() => addToCart(item)}
                      className="cursor-pointer rounded-lg bg-stone-900 px-3.5 py-1.5 text-sm font-medium text-white transition hover:bg-stone-700 active:scale-95"
                    >
                      Add
                    </button>
                  </li>
                ))}
              </ul>
            ) : (
              <h1 className="py-6 text-center text-sm text-stone-500">
                No Menu items
              </h1>
            )}
          </div>

          {/* Cart & Checkout */}
          <div className="flex flex-col justify-between rounded-xl border border-stone-200 bg-white p-5 shadow-xs">
            <div>
              <h2 className="mb-4 text-lg font-semibold text-stone-900">
                Your Cart
              </h2>
              {cart.length > 0 ? (
                <ul className="divide-y divide-stone-200">
                  {cart.map((line) => (
                    <li
                      key={line.id}
                      className="flex items-center justify-between py-3 first:pt-0 last:pb-0"
                    >
                      <span className="text-sm font-medium text-stone-800">
                        {line.name} x {line.qty} -{" "}
                        <span className="font-semibold text-stone-950">
                          ${line.price * line.qty}
                        </span>
                      </span>
                      <button
                        onClick={() => removeFromCart(line.id)}
                        className="h-7 w-7 cursor-pointer rounded-md border border-stone-300 bg-stone-50 font-bold text-stone-800 transition hover:border-rose-300 hover:bg-rose-50 hover:text-rose-700"
                      >
                        -
                      </button>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="py-6 text-center text-sm text-stone-500">
                  Cart is empty
                </p>
              )}
            </div>

            <div className="mt-6 space-y-3 border-t border-stone-200 pt-4">
              <p className="flex items-center justify-between text-base font-bold text-stone-950">
                <span>Total:</span>
                <span>${total}</span>
              </p>

              <input
                value={customer}
                onChange={(e) => setCustomer(e.target.value)}
                placeholder="Your name"
                className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm text-stone-900 placeholder-stone-400 focus:border-stone-900 focus:outline-none focus:ring-2 focus:ring-stone-900/15"
              />
              <input type="number" name="" id="" value={tableNumber} onChange={(e)=>setTableNumber(e.target.value)}/>

              <button
                onClick={placeOrder}
                className="w-full cursor-pointer rounded-lg bg-amber-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-amber-700 active:scale-[0.99]"
              >
                Place order
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
