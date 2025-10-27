import { Skeleton } from "@/components/ui/skeleton";

import React from "react";

const ProductListingCardSkeleton = () => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
      {Array.from({ length: 6 }).map((_, idx) => (
        <div
          key={`skeleton-${idx}`}
          className="bg-white overflow-hidden rounded-[11.38px]"
        >
          {/* 🦴 Image placeholder */}
          <Skeleton className="w-full h-[238px] bg-[#F3F4F6]" />

          {/* 🦴 Content placeholder */}
          <div className="p-5 space-y-5">
            {/* title */}
            <Skeleton className="h-10 w-3/4" />

            {/* dimensions grid */}
            <div className="grid grid-cols-3 gap-3">
              <div className="space-y-2">
                <Skeleton className="h-3 w-10" />
                <Skeleton className="h-6 w-20" />
              </div>
              <div className="space-y-2">
                <Skeleton className="h-3 w-12" />
                <Skeleton className="h-6 w-20" />
              </div>
              <div className="space-y-2">
                <Skeleton className="h-3 w-16" />
                <Skeleton className="h-6 w-20" />
              </div>
            </div>

            {/* button */}
            <Skeleton className="h-10 w-full mt-8" />
          </div>
        </div>
      ))}
    </div>
  );
};

export default ProductListingCardSkeleton;
