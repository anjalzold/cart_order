import { isAdmin } from "@/lib/auth";
import LoginPage from "./LoginPage";
import AdminOrders from "./AdminOrder";
import { Suspense } from "react";

export default function AdminPage(){
  return (
    <Suspense fallback={
      <div className="flex min-h-screen items-center justify-center bg-stone-50 text-sm text-stone-500">
          Loading...
        </div>
    }
    >
      <AdminGate/>
    </Suspense>
  )

 
}

async function AdminGate(){
   if(!(await isAdmin())){
    return <LoginPage/>;
  }
  return <AdminOrders/>
}

