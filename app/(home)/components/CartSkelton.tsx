import React from "react";

export default function CartSkeleton() {
  return (
    <div className="container mx-auto px-8 mt-10 animate-pulse">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        
        <div className="md:col-span-2">
          <div className="h-6 bg-gray-300 rounded w-32 mb-6" />

          {[1, 2, 3].map((_, i) => (
            <div
              key={i}
              className="flex items-center justify-between border-b pb-4 mb-4"
            >
              <div className="flex items-center gap-4">
                <div className="w-[120px] h-[120px] bg-gray-300 rounded" />
                <div>
                  <div className="h-4 w-40 bg-gray-300 rounded mb-2" />
                  <div className="h-4 w-24 bg-gray-200 rounded" />
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="flex items-center border rounded px-2 py-1">
                  <div className="h-4 w-4 bg-gray-300 rounded mx-2" />
                  <div className="h-4 w-6 bg-gray-300 rounded" />
                  <div className="h-4 w-4 bg-gray-300 rounded mx-2" />
                </div>
                <div className="h-4 w-12 bg-gray-300 rounded" />
                <div className="h-4 w-4 bg-gray-300 rounded" />
              </div>
            </div>
          ))}
        </div>

        {/* Skeleton for Order Summary */}
        {/* <div className="border p-6 rounded-lg shadow-sm">
          <div className="h-5 w-40 bg-gray-300 rounded mb-6" />
          <div className="flex justify-between mb-2">
            <div className="h-4 w-20 bg-gray-300 rounded" />
            <div className="h-4 w-12 bg-gray-300 rounded" />
          </div>
          <div className="flex justify-between mb-4">
            <div className="h-4 w-20 bg-gray-300 rounded" />
            <div className="h-4 w-12 bg-gray-300 rounded" />
          </div>
          <hr className="mb-4" />
          <div className="flex justify-between mb-4">
            <div className="h-4 w-20 bg-gray-400 rounded" />
            <div className="h-4 w-16 bg-gray-400 rounded" />
          </div>
          <div className="h-10 bg-gray-300 rounded w-full" />
        </div> */}
      </div>
    </div>
  );
}
