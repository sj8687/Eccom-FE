"use client";

import { useProductStore } from "@/app/store/products";
import React, { useEffect } from "react";
import ProductSkeleton from "./ProductSkelton";
import { useRouter } from "next/navigation";
import Image from "next/image";

const ProductList = () => {
  const { products, loading, error, fetchProducts, setSelectedProduct } = useProductStore();
  const router = useRouter();


  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const handleProduct = (products: any) => {
    setSelectedProduct(products);
    router.push(`/ProductCategory/productmodal`);

  }

  return (
    <>
      <div className="max-w-6xl mx-auto grid grid-cols-2 sm:grid-cols-2 mt-3  lg:grid-cols-3 gap-8 p-6 ">
        {
          loading ? Array.from({ length: 12 }).map((_, index) => (
            <ProductSkeleton key={index} />
          ))

            :

            products.map((product) => (
              <div
                key={product.id}
                className="flex flex-col items-center  p-4 rounded-lg transition"
              >

                <div className="relative group">
                  <Image
                    src={product.imageUrl}
                    alt={product.name}
                    width={200}
                    height={200}
                    className="sm:w-100 sm:h-100 w-36 h-40 object-cover mb-4 rounded-md transition-opacity duration-300"
                  />

                  <Image
                    src={product.hoverImageUrl}
                    alt={product.name}
                    fill
                    className="absolute border rounded-2xl inset-0 lg:w-[400px] lg:h-[400px] sm:w-[250px] sm:h-[370px] object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  />
                </div>


                <h2 className={`text-[16px] flex items-center justify-center text-center font-semibold mb-1 ${product.textcolor}`}>
                  {product.name}
                </h2>

                <p className="text-gray-800 font-medium mb-4">₹{product.price}</p>

                <button
                  onClick={() => handleProduct(product)}
                  className="mt-auto font-semibold w-full border cursor-pointer border-black py-1 sm:py-2 rounded-md hover:bg-black hover:text-white transition-colors"
                >
                  Add to Cart
                </button>
              </div>

            ))}


      </div>

    </>
  );
};

export default ProductList;
