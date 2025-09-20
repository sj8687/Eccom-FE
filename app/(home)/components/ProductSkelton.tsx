
const ProductSkeleton = () => {
  return (
    <div className="flex mt-10 flex-col items-center p-4 rounded-lg animate-pulse ">
      <div className="relative w-36 h-40 sm:w-60 sm:h-72 lg:w-85 lg:h-96 mb-4 bg-gray-200 rounded-md" />

      <div className="h-4 w-24 bg-gray-200 rounded mb-2" />

      <div className="h-4 w-16 bg-gray-200 rounded mb-4" />

      <div className="h-10 w-full bg-gray-200 rounded" />
    </div>
  );
};

export default ProductSkeleton;
