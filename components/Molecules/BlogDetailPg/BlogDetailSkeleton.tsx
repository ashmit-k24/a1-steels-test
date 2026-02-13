"use client";

import React from "react";
import { Skeleton } from "@/components/ui/skeleton";

const BlogDetailSkeleton = () => {
  return (
    <section className="BlogBanner detail-pg mt-[96px] lg:mt-30">
      <div className="container">
        {/* Banner Image */}
        <Skeleton className="w-full h-[320px] sm:h-[420px] lg:h-[600px] rounded-[20px] mt-11" />

        {/* Breadcrumb */}
        <div className="mt-10">
          <Skeleton className="w-[220px] h-[18px] mb-5" />
        </div>

        {/* Title */}
        <div className="mt-2 md:mt-5 mb-2 space-y-3">
          <Skeleton className="w-10/12 h-[38px] sm:h-[44px] xl:h-[64px]" />
          <Skeleton className="w-7/12 h-[38px] sm:h-[44px] xl:h-[64px]" />
        </div>

        {/* Content preview (optional but helps continuity) */}
        <div className="max-w-4xl mt-10 space-y-4">
          {Array.from({ length: 6 }).map((_, i) => (
            <Skeleton
              key={i}
              className="h-[16px]"
              style={{ width: `${90 - i * 5}%` }}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogDetailSkeleton;
