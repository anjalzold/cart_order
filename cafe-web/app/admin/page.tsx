"use client";
import { useEffect, useState } from "react";



import type { OrderItem, Order } from "@/db/schema";

type OrderLine = { name: string; qty: number; unitPrice: number };
type OrderWithItems = Order & { items: OrderLine[] };

type Status = "received" | "ready" | "completed"

// 1. add: type Status = "received" | "ready" | "completed"
//    and change Order's status from string to Status

// 2. MOVE fetchOrder out of useEffect and into the component body
//    (rename it loadOrders), so other functions can call it.
//    useEffect then just calls loadOrders()



export default function AdminPage() {
  const [orders, setOrders] = useState<OrderWithItems[]>([]);
  const [message, setMessage] = useState("");
  const [password,setPassword] = useState("")
  const [isLoggedIn, setIsLoggedIn] = useState(false);


  async function loadOrders() {
    try {
      const response = (await fetch("/api/orders",{
        headers:{
          "x-admin-password":password
        }
      }));
      if(response.status === 401){
        setMessage("Wrong Password")
        console.log(message)
        setOrders([])
        return
      }
      if (!response.ok) {
        setIsLoggedIn(false);
        throw new Error("Failed to fetch order");
      }
      const data: OrderWithItems[] = await response.json();
      setOrders(data);
      setMessage("")
      setIsLoggedIn(true); 
    } catch (error) {
      console.error(error);
      setMessage("Failed to Fetch Order");
    }
  }

  // 3. updateStatus(id: number, status: Status):
//    fetch("/api/orders/" + id) with method "PATCH", the JSON header,
//    and body JSON.stringify({ status }).
//    Not ok -> setMessage with the server's error. Ok -> loadOrders().
//    try/catch for network failure.

const updateStatus = async (id: number, status: Status) => {
    try {
      const response = await fetch(`/api/orders/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json","x-admin-password":password},
        body: JSON.stringify({ status }),
      });
      const data: { error?: string } = await response.json();
  
      if (!response.ok) {
        setMessage(data.error ?? "Failed to update status");
        return;
      }
      setMessage("");
      loadOrders();
    } catch (error) {
      console.error(error);
      setMessage("Could not reach the server. Try again.");
    }
  };

  return (
    <div className="min-h-screen bg-stone-50 p-6 md:p-10 text-stone-800">
      <div className="max-w-5xl mx-auto">
{// 1. state: password (string)
// 2. input type="password" and a "Log in" button that calls loadOrders
//    (remove the automatic loadOrders() in useEffect, because at page load
//    there is no password yet)
// 3. loadOrders: add headers { "x-admin-password": password } to the fetch.
//    if response.status === 401 -> setMessage("Wrong password") and
//    setOrders([]). Check this BEFORE the general !response.ok
// 4. updateStatus: send the same header on the PATCH
}


{!isLoggedIn && (
  <div className="flex min-h-[70vh] flex-col items-center justify-center gap-3 px-4">
    <div className="flex w-full max-w-md flex-col sm:flex-row items-stretch sm:items-center gap-3 rounded-xl border border-stone-200 bg-white p-4 shadow-sm">
      <input
        type="password"
        placeholder="Enter admin password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && loadOrders()}
        className="flex-1 rounded-lg border border-stone-300 bg-stone-50 px-3.5 py-2 text-sm text-stone-900 placeholder-stone-400 focus:border-stone-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-stone-200"
      />
      <button
        onClick={() => loadOrders()}
        className="rounded-lg bg-stone-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-stone-700 active:scale-[0.99] cursor-pointer"
      >
        Login
      </button>
    </div>

    {message && (
      <div className="w-full max-w-md rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
        {message}
      </div>
    )}
  </div>
)}


{isLoggedIn && (
  <div className="">

        {/* Header */}
        <div className="flex items-center justify-between border-b border-stone-200 pb-4 mb-6">
          <h1 className="text-2xl font-bold tracking-tight text-stone-900">
            Orders
          </h1>
          <span className="text-sm font-medium text-stone-500">
            {orders.length} {orders.length === 1 ? "order" : "orders"}
          </span>
        </div>

        {/* Error / Status Message */}
        {message && (
          <div className="mb-6 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
            {message}
          </div>
        )}

        {/* Orders Grid */}
        {orders.length === 0 && !message ? (
          <p className="text-center text-stone-500 py-12">No orders found.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {orders.map((order) => (
              <div
                key={order.id}
                className="flex flex-col justify-between rounded-xl border border-stone-200 bg-white p-5 shadow-sm transition hover:shadow-md"
              >
                <div>
                  {/* Top Row: ID, Customer & Status Badge */}
                  <div className="flex items-start justify-between gap-2 mb-3">
                    <div>
                      <span className="text-xs font-semibold uppercase tracking-wider text-stone-400">
                        #{order.id}
                      </span>
                      <h2 className="text-lg font-semibold text-stone-900">
                        {order.customer}
                      </h2>
                    </div>
                  <span
                      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium capitalize ${
                        order.status.toLowerCase() === "completed"
                          ? "bg-emerald-100 text-emerald-800"
                          : order.status.toLowerCase() === "pending"
                          ? "bg-amber-100 text-amber-800"
                          : "bg-stone-100 text-stone-700"
                      }`}
                    >
                      {order.status}
                    </span>
                  </div>

                  {/* Items List */}
                  <ul className="divide-y divide-stone-100 border-t border-b border-stone-100 my-3 py-1">
                    {order.items.map((item) => (
                      <li
                        key={item.name}
                        className="flex items-center justify-between py-1.5 text-sm text-stone-600"
                      >
                        <span>{item.name}</span>
                        <span className="font-medium text-stone-900">
                          × {item.qty}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Footer: Total */}
                <div className="flex items-center justify-between pt-2">
                  <span className="text-sm font-medium text-stone-500">Total</span>
                  <span className="text-base font-bold text-stone-900">
                    ${order.total.toFixed(2)}
                  </span>
                </div>

                {
// 4. in the JSX, under each order:
//    "received" -> button "Mark ready" -> updateStatus(order.id, "ready")
//    "ready"    -> button "Complete"   -> updateStatus(order.id, "completed")
//    "completed"-> no button
}

  {order.status === "received" && (
                    <button
                      onClick={() => updateStatus(order.id, "ready")}
                      className="w-full rounded-lg bg-amber-600 px-3 py-2 text-sm font-medium text-white transition hover:bg-amber-700"
                    >
                      Mark ready
                    </button>
                  )}

                  {order.status === "ready" && (
                    <button
                      onClick={() => updateStatus(order.id, "completed")}
                      className="w-full rounded-lg bg-emerald-600 px-3 py-2 text-sm font-medium text-white transition hover:bg-emerald-700"
                    >
                      Complete
                    </button>
                  )}

              </div>
            ))}
          </div>
        )}
  </div>
  

  
)}

      </div>
    </div>
  );
}
