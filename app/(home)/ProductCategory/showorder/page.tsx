"use client";
import { useProductStore } from "@/app/store/products";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import CartSkeleton from "../../components/CartSkelton";



export default function OrdersPage() {
  const { orders, fetchOrders, loading } = useProductStore();
  const router = useRouter();
   const {data:authData,status} = useSession();
            const email = authData?.user?.email as string
      
          useEffect(() => {
          if (status === "loading") return;
      
          if (!authData || !authData.user) {
            router.push("/login");
          }
        }, [authData, status, router]);

  useEffect(() => {
    if (email) {
      fetchOrders(email);
    }
  }, [email, fetchOrders]);

  if (loading) {
    return <p className="text-center mt-10"><CartSkeleton /></p>;
  }

  if (orders.length === 0) {
    return <p className="text-center mt-10">No orders found.</p>;
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-semibold mb-6">My Orders</h1>

      <div className="space-y-6">
        {orders.map((order) => (
          <div key={order.id} className="border rounded-lg shadow-sm p-4">
            <div className="flex justify-between mb-3">
              <div>
                <h2 className="text-lg font-medium">Order ID: {order.id}</h2>
                <p className="text-gray-500 text-sm">
                  Placed on {new Date(order.createdAt).toLocaleDateString()}
                </p>
              </div>
              <p className="text-lg font-bold">₹{order.total.toFixed(2)}</p>
            </div>

            <div className="space-y-3">
              {order.items.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between bg-gray-50 p-3 rounded-md"
                >
                  <div className="flex items-center space-x-3">
                    <img
                      src={item.imageUrl}
                      alt={item.name}
                      className="w-16 h-16 object-cover rounded-md"
                    />
                    <div>
                      <p className="font-medium">{item.name}</p>
                      <p className="text-sm text-gray-600">
                        Qty: {item.quantity}
                      </p>
                    </div>
                  </div>
                  <p className="font-semibold">₹{(item.price * item.quantity).toFixed(2)}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
