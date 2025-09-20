"use client";

import Image from "next/image";
import { RiDeleteBin3Fill } from "react-icons/ri";
import { useEffect, useState } from "react";
import { useProductStore } from "@/app/store/products";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import CartSkeleton from "./CartSkelton";

interface CartModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function CartModal({ isOpen, onClose }: CartModalProps) {
    const { fetchCart, updateCart, deleteItem, mycart, loading } = useProductStore();
    const { data: authData, status } = useSession();
    const router = useRouter();
    const email = authData?.user?.email;



    useEffect(() => {
        if (status === "loading") return;
        if (!authData || !authData.user) {
            router.push("/login");
        }
    }, [authData, status, router]);

    useEffect(() => {
        if (isOpen && email) {
            fetchCart(email as string);
        }
    }, [isOpen, email, fetchCart]);

    const subtotal = mycart.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    );


  

    return (
        <div>
            <div
                className={`fixed  inset-0 backdrop-blur-sm bg-opacity-50 bg-blend-color-burn z-40 transition-opacity duration-300 ${isOpen ? "opacity-100 visible" : "opacity-0 invisible"
                    }`}
                onClick={onClose}
            ></div>

            <div
                className={`fixed right-0 top-0 h-full w-full sm:w-[400px] bg-white shadow-2xl z-50 flex flex-col transform transition-transform duration-300 ${isOpen ? "translate-x-0" : "translate-x-full"
                    }`}
            >
                <div className="flex justify-between items-center p-4 border-b">
                    <h2 className="text-xl font-bold">
                        Cart ({mycart.length} {mycart.length === 1 ? "item" : "items"})
                    </h2>
                    <button
                        onClick={onClose}
                        className="text-gray-500 hover:text-black text-2xl"
                    >
                        ✕
                    </button>
                </div>

                <div className="flex-1 overflow-y-auto p-4">
                    {loading ? (
                        Array.from({ length: 1 }).map((_, index) => (
                            <CartSkeleton key={index} />
                        ))
                    ) : mycart.length === 0 ? (
                        <p className="text-gray-500 text-center mt-10">
                            Your cart is empty
                        </p>
                    ) : (
                        mycart.map((item) => (
                            <div
                                key={item.productId}
                                className="flex items-center justify-between gap-2 border-b pb-4 mb-4"
                            >
                                <div className="flex items-center gap-4">
                                    <Image
                                        src={item.imageUrl}
                                        alt={item.name}
                                        width={80}
                                        height={80}
                                        className="rounded border"
                                    />
                                    <div>
                                        <h3 className="font-semibold mb-1">
                                            {item.name.slice(0, 6)}
                                        </h3>
                                        <p className="text-gray-600">₹{item.price}</p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-3">
                                    <div className="flex items-center border rounded">
                                        <button
                                            onClick={() =>
                                                updateCart(item.id, Math.max(1, item.quantity - 1))
                                            }
                                            className="px-2 py-1 hover:bg-gray-100"
                                        >
                                            -
                                        </button>
                                        <span className="px-3">{item.quantity}</span>
                                        <button
                                            onClick={() => updateCart(item.id, item.quantity + 1)}
                                            className="px-2 py-1 hover:bg-gray-100"
                                        >
                                            +
                                        </button>
                                    </div>

                                    <span className="font-semibold">
                                        ₹{(item.price * item.quantity).toFixed(2)}
                                    </span>

                                    <button
                                        onClick={() => deleteItem(item.id)}
                                        className="text-gray-500 hover:text-red-500"
                                    >
                                        <RiDeleteBin3Fill />
                                    </button>
                                </div>
                            </div>
                        ))
                    )}
                </div>

                <div className="border-t p-4">
                    <div className="flex justify-between mb-2">
                        <span>Subtotal</span>
                        <span>₹{subtotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between mb-2">
                        <span>Shipping</span>
                        <span>Free</span>
                    </div>
                    <hr className="my-3" />
                    <div className="flex justify-between text-lg font-bold mb-4">
                        <span>Total</span>
                        <span>₹{subtotal.toFixed(2)}</span>
                    </div>
                    <button onClick={() => {
                         onClose();
                        router.push("/ProductCategory/Addressmodal")
                    }}
                    className="w-full bg-blue-600 text-white py-2.5 rounded hover:bg-blue-700 mb-4 cursor-pointer">
                        Checkout
                    </button>

                    <button onClick={() => {
                        onClose();
                        router.push("/ProductCategory/cart");
                    }} className="w-full  text-black border-2 hover:border-2.5 text-[17px] border-blue-500 py-3  rounded cursor-pointer">
                        View Cart
                    </button>

  
                </div>
            </div>
        </div>
    );
}
