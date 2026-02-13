import { SkeletonBox } from "@/components/Atoms/SkeletonBox/SkeletonBox";

export const ProductDetailsSkeleton = () => {
  return (
    <div className="flex flex-col lg:flex-row gap-8">
      <div className="lg:w-2/12 w-full space-y-4">
        <SkeletonBox className="h-6 w-3/4" />
        <SkeletonBox className="h-6 w-full" />
        <SkeletonBox className="h-6 w-5/6" />
        <SkeletonBox className="h-6 w-2/3" />
      </div>

      {/* Product Details */}
      <div className="lg:w-6/12 w-full space-y-6">
        <SkeletonBox className="h-80 w-full" />
        <SkeletonBox className="h-8 w-3/4" />
        <SkeletonBox className="h-4 w-full" />
        <SkeletonBox className="h-4 w-5/6" />
        <SkeletonBox className="h-4 w-4/6" />
      </div>

      {/* Product Information */}
      <div className="lg:w-4/12 w-full space-y-4">
        <SkeletonBox className="h-10 w-full" />
        <SkeletonBox className="h-6 w-3/4" />
        <SkeletonBox className="h-6 w-full" />
        <SkeletonBox className="h-6 w-5/6" />
        <SkeletonBox className="h-12 w-full mt-4" />
      </div>
    </div>
  );
};
