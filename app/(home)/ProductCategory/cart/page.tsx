"use client";

import { useEffect } from "react";
import Image from "next/image";
import { useProductStore } from "@/app/store/products";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import CartSkeleton from "../../components/CartSkelton";
import { RiDeleteBin3Fill } from "react-icons/ri";


export default function CartPage() {
    const {fetchCart,updateCart,deleteItem,mycart,loading} = useProductStore();
    const router = useRouter();
    const {data:authData,status} = useSession();
    const email = authData?.user?.email;

   useEffect(() => {
    if (status === "loading") return;

    if (!authData || !authData.user) {
      router.push("/login");
    }
  }, [authData, status, router]);


    useEffect(()=>{
        fetchCart(email as string)
    },[email,fetchCart,updateCart])

const subtotal = mycart.reduce(
  (total, item) => total + item.price * item.quantity,
  0
);


  return (
    <div className="container mx-auto px-8 mt-10">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        
        <div className="md:col-span-2">
          <h2 className="text-2xl font-bold mb-6">My Cart</h2>

 {
          loading ? Array.from({ length:1 }).map((_, index) => (
            <CartSkeleton key={index} />
          ))

            :
          mycart.map((item) => (
            
            <div
              key={item.productId}
              className="flex items-center justify-between gap-2 border-b pb-4 mb-4"
            >
              <div className="flex items-center gap-4">
                <Image
                  src={item.imageUrl}
                  alt={item.name}
                  width={200}
                  height={200}
                  className="rounded border"
                />
                <div >
                  <h3 className="font-semibold mb-14 sm:mb-1.5 ">{item.name.slice(0,6)}</h3>  
                  <p className="text-gray-600">₹{item.price}</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="flex items-center border rounded">
                  <button
                    onClick={() =>
                      updateCart(item.id, Math.max(1, item.quantity - 1))
                    }
                    className="px-3 py-1 hover:bg-gray-100"
                  >
                    -
                  </button>
                  <span className="px-4">{item.quantity}</span>
                  <button
                    onClick={() => updateCart(item.id, item.quantity + 1)}
                    className="px-3 py-1 hover:bg-gray-100"
                  >
                    +
                  </button>
                </div>


                <span className="font-semibold">₹{(item.price * item.quantity).toFixed(2)}</span>


                <button
                  onClick={() => deleteItem(item.id)}
                  className="text-gray-500 hover:text-red-500 cursor-pointer"
                >
                  <RiDeleteBin3Fill />
                </button>
              </div>
            </div>
          ))}
        </div>



        <div className="border p-6 rounded-lg shadow-sm">
          <h2 className="text-xl font-bold mb-4">Order Summary</h2>
          <div className="flex justify-between mb-2">
            <span>Subtotal</span>
            <span>₹{subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between mb-4">
            <span>Shipping</span>
            <span>Free</span>
          </div>
          <hr className="mb-4" />
          <div className="flex justify-between text-lg font-bold mb-4">
            <span>Total</span>
            <span>₹{subtotal.toFixed(2)}</span>
          </div>
          <button  onClick={() => {
                        router.push("/ProductCategory/Addressmodal")
                    }} className="w-full bg-black text-white py-2 rounded hover:bg-gray-800">
            Checkout
          </button>
 
        </div>

         
      </div>
    </div>
  );
}
