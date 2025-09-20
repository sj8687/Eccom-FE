"use client";

import { useProductStore } from "@/app/store/products";
import { useEffect, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { useSession } from "next-auth/react";
import { FaSpinner } from "react-icons/fa";

const ProductModal = () => {
  const { selectedProduct, setSelectedProduct ,loading} = useProductStore();
  const addCart = useProductStore((state) => state.addCart)
  const [quantity, setQuantity] = useState(1);
  const router = useRouter();
   const {data:authData,status} = useSession();
      const email = authData?.user?.email;

    useEffect(() => {
    if (status === "loading") return;

    if (!authData || !authData.user) {
      router.push("/login");
    }
  }, [authData, status, router]);


       if (!selectedProduct){
          return null;
      } 

  const handleClose = () => {
    setSelectedProduct(null);
     router.push('/');
  }

  const handleAddToCart = async () => {
   try {
    await addCart({
      id: selectedProduct.id,
      productId: selectedProduct.id,
      name: selectedProduct.name,
      price: selectedProduct.price,
      imageUrl: selectedProduct.imageUrl,
      quantity: quantity,
      email: email ?? "",
    })

    toast.success(`${quantity} ${selectedProduct.name} added to cart`)
    handleClose();
   } catch (error) {
    
   }
  };

  return (
    <div className="flex items-center justify-center mt-10">
      <div className="bg-white  max-w-8xl rounded-lg p-6  ">
        
        <button
          onClick={handleClose}
          className=" top-28 absolute right-14 text-gray-500 hover:text-black cursor-pointer text-2xl"
        >
          ✕
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
          <div className="flex justify-center items-center  flex-col">
            <div className=" mb-4 border">
              <Image
                src={selectedProduct.imageUrl}
                alt={selectedProduct.name}
                height={500}
                width={500}
              
                className="object-cover  rounded-md"
              />
            </div>


            <div className="flex gap-3">
              <div className="relative w-16 h-16 border rounded cursor-pointer hover:border-black transition">
                <Image
                  src={selectedProduct.imageUrl}
                  alt={selectedProduct.name}
                  fill
                  className="object-cover rounded"
                />
              </div>
              <div className="relative w-16 h-16 border rounded cursor-pointer hover:border-black transition">
                <Image
                  src={selectedProduct.hoverImageUrl}
                  alt={selectedProduct.name}
                  fill
                  className="object-cover rounded"
                />
              </div>
            </div>
          </div>


          <div className="flex flex-col mt-0">
            <h2 className="text-3xl font-semibold mb-1">{selectedProduct.name}</h2>
            <p className="text-gray-500 text-sm mb-4">SKU: 0003</p>

            <p className="text-2xl font-bold mb-4">₹{selectedProduct.price}</p>

            <div className="mb-4">
              <p className="font-medium mb-2">
                Color: <span className="text-gray-600">{selectedProduct.color}</span>
              </p>
              <div className="flex items-center gap-3">
                <div
                  className="w-6 h-6 rounded-full border cursor-pointer"
                  style={{ backgroundColor: selectedProduct.color }}
                ></div>
              </div>
            </div>

            <div className="mb-4">
              <p className="font-medium mb-2">Quantity *</p>
              <div className="flex items-center border rounded w-32">
                <button
                  onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
                  className="w-10 h-10 flex items-center justify-center hover:bg-gray-100"
                >
                  -
                </button>
                <span className="flex-1 text-center">{quantity}</span>
                <button
                  onClick={() => setQuantity((prev) => prev + 1)}
                  className="w-10 h-10 flex items-center justify-center hover:bg-gray-100"
                >
                  +
                </button>
              </div>
            </div>

            <button
              onClick={handleAddToCart}
              disabled={loading}
              className={`cursor-pointer text-white py-2 rounded bg-black transition w-[450px] mb-6  ${loading ? 'opacity-70 cursor-not-allowed text-2xl' : ''}`}
            >
                 {loading ? <FaSpinner className="flex justify-center items-center text-center" /> : ' Add to Cart'} 
            </button>

            <div className="space-y-4">
              <div>
                <h3 className="font-medium mb-2">PRODUCT INFO</h3>
                <p className="text-gray-600 text-sm font-[550]">
                  I'm a product detail. I'm a great place to add more information about your product
                  such as sizing, material, care instructions and cleaning instructions.
                </p>
              </div>

              <div>
                <h3 className="font-medium mb-2">RETURN & REFUND POLICY</h3>
                <p className="text-gray-600 text-sm  font-[550]">
                  You can return the product within 7 days of delivery if there are any issues.
                </p>
              </div>

              <div>
                <h3 className="font-medium mb-2">SHIPPING INFO</h3>
                <p className="text-gray-600 text-sm  font-[550]">
                  Standard shipping takes 3-5 business days depending on your location.
                </p>
              </div>
            </div>

            
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductModal;
