"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import type { Order } from "@/db/schema";

type OrderLine = { name: string; qty: number; unitPrice: number };
type OrderWithItems = Order & { items: OrderLine[] };
type Status = "received" | "ready" | "completed";

export default function AdminOrders() {
  const router = useRouter();
  const [orders, setOrders] = useState<OrderWithItems[]>([]);
  const [message, setMessage] = useState("");

  useEffect(() => {
    loadOrders();
    const timer = setInterval(loadOrders, 15000);
    return () => clearInterval(timer);
  }, []);

  async function loadOrders() {
    try {
      const response = await fetch("/api/orders");
      if (response.status === 401) {
        router.push("/admin");
        router.refresh();
        return;
      }
      if (!response.ok) {
        throw new Error("Failed to fetch orders");
      }
      const data: OrderWithItems[] = await response.json();
      setOrders(data);
      setMessage("");
    } catch (error) {
      console.error(error);
      setMessage("Failed to fetch orders");
    }
  }

  async function updateStatus(id: number, status: Status) {
    try {
      const response = await fetch(`/api/orders/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      if (response.status === 401) {
        router.push("/admin");
        router.refresh();
        return;
      }
      const data: { error?: string } = await response.json();
      if (!response.ok) {
        setMessage(data.error ?? "Failed to update status");
        return;
      }
      setMessage("");
      await loadOrders();
    } catch (error) {
      console.error(error);
      setMessage("Could not reach the server. Try again.");
    }
  }

  async function logout() {
  try {
    const response = await fetch("/api/logout", { method: "POST" });
    if (!response.ok) {
      setMessage("Failed to log out. Please try again.");
      return;
    }
    router.push("/admin");
    router.refresh(); // clears cached Server Component data so /admin checks auth again
  } catch (error) {
    console.error(error);
    setMessage("Could not reach the server. Try again.");
  }
}

  return (
    <div className="min-h-screen bg-stone-50 p-6 md:p-10 text-stone-800">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
       {/* Header */}
<div className="flex items-center justify-between border-b border-stone-200 pb-4 mb-6">
  <div>
    <h1 className="text-2xl font-bold tracking-tight text-stone-900">
      Orders
    </h1>
    <span className="text-sm font-medium text-stone-500 tabular-nums">
      {orders.length} {orders.length === 1 ? "order" : "orders"}
    </span>
  </div>

  <button
    onClick={logout}
    className="rounded-lg border border-stone-300 bg-white px-3.5 py-1.5 text-sm font-medium text-stone-700 transition hover:bg-stone-100 active:scale-[0.99] cursor-pointer"
  >
    Logout
  </button>
</div>

        {/* Error / Status Message */}
        {message && (
          <div className="mb-6 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
            {message}
          </div>
        )}

        {/* Orders Grid */}
        {orders.length === 0 && !message ? (
          <div className="rounded-xl border border-dashed border-stone-300 bg-white py-16 text-center text-sm text-stone-500">
            No orders found.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {orders.map((order) => (
              <div
                key={order.id}
                className="flex flex-col justify-between rounded-xl border border-stone-200 bg-white p-5 shadow-sm transition hover:shadow-md"
              >
                {/* Top: Order Info & Items */}
                <div>
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div className="min-w-0">
                      <span className="text-xs font-semibold uppercase tracking-wider text-stone-400">
                        #{order.id}
                      </span>
                      <h2 className="truncate text-lg font-semibold text-stone-900">
                        {order.customer}
                      </h2>
                      <p className="text-sm text-stone-500">
                        Table {order.tableNumber}
                      </p>
                    </div>
                    <span
                      className={`shrink-0 inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium capitalize ${
                        order.status.toLowerCase() === "completed"
                          ? "bg-emerald-100 text-emerald-800"
                          : order.status.toLowerCase() === "ready"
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
                        className="flex items-center justify-between gap-2 py-1.5 text-sm text-stone-600"
                      >
                        <span className="truncate">{item.name}</span>
                        <span className="shrink-0 font-medium text-stone-900 tabular-nums">
                          × {item.qty}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Bottom: Total & Action Button */}
                <div className="pt-1">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-stone-500">
                      Total
                    </span>
                    <span className="text-base font-bold text-stone-900 tabular-nums">
                      ${order.total.toFixed(2)}
                    </span>
                  </div>

                  {order.status === "received" && (
                    <button
                      onClick={() => updateStatus(order.id, "ready")}
                      className="mt-3 w-full rounded-lg bg-amber-600 px-3 py-2 text-sm font-medium text-white transition hover:bg-amber-700 active:scale-[0.99] cursor-pointer"
                    >
                      Mark ready
                    </button>
                  )}

                  {order.status === "ready" && (
                    <button
                      onClick={() => updateStatus(order.id, "completed")}
                      className="mt-3 w-full rounded-lg bg-emerald-600 px-3 py-2 text-sm font-medium text-white transition hover:bg-emerald-700 active:scale-[0.99] cursor-pointer"
                    >
                      Complete
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}