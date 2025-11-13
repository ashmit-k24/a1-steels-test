"use client";

import BlogListing from "@/components/Molecules/BlogListing/blogListing";
import { Suspense } from "react";

export default function BlogPage() {
  return (
    <>
      <Suspense
        fallback={
          <div className="h-screen flex items-center justify-center">
            Loading...
          </div>
        }
      >
        <BlogListing />
      </Suspense>
    </>
  );
}
