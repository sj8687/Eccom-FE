"use client";

import { useProductStore } from "@/app/store/products";
import { useSession } from "next-auth/react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { toast } from "react-toastify";



export default function CheckoutModal() {
     const router = useRouter();
       const  {addAddress,loading,error} = useProductStore()

     const {data:authData,status} = useSession();
          const email = authData?.user?.email as string
    
        useEffect(() => {
        if (status === "loading") return;
    
        if (!authData || !authData.user) {
          router.push("/login");
        }
      }, [authData, status, router]);
    

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);

   

    const data = {
      fullName: formData.get("name") as string,
      phone: formData.get("phone") as string,
      pincode: formData.get("pincode") as string,
      city: formData.get("city") as string,
      address: formData.get("address") as string,
    };

    await addAddress(email, data);

      if (!error) {
      toast.success("order conform successfully!");
      router.push("/ProductCategory/showorder");
    }
  };

  return (
    <>
    
      <div className="flex items-center justify-center p-4 mt-12">
        <div className="bg-white w-full max-w-lg rounded-2xl shadow-lg p-6 relative">
          <Link href="/">
          <button
            
            className="absolute top-3 right-3 text-gray-500 hover:text-black text-xl"
          >
            ✕
          </button>
          </Link>

          <h2 className="text-2xl font-bold text-center mb-6">Checkout Details</h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">Full Name</label>
              <input
                type="text"
                name="name"
                required
                className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-black outline-none"
                placeholder="Enter your full name"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Phone Number</label>
              <input
                type="tel"
                name="phone"
                pattern="[0-9]{10}"
                maxLength={10}
                required
                className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-black outline-none"
                placeholder="Enter 10 digit phone number"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Pincode</label>
                <input
                  type="text"
                  name="pincode"
                  pattern="[0-9]{6}"
                  maxLength={6}
                  required
                  className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-black outline-none"
                  placeholder="Enter pincode"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">City</label>
                <input
                  type="text"
                  name="city"
                  required
                  className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-black outline-none"
                  placeholder="Enter city"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Address</label>
              <textarea
                name="address"
                required
                className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-black outline-none resize-none"
                placeholder="Enter your full address"
                rows={3}
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full bg-black text-white py-2 rounded-lg hover:bg-gray-800 transition"
            >
              Confirm & Place order
            </button>
          </form>
        </div>
      </div>
    </>
  );
}
