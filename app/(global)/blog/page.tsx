"use client";

import BlogCard from "@/components/Molecules/BlogListing/BlogCard";
import Footer from "@/components/Organisms/Footer/Footer";
import { useRecentPosts } from "@/providers/recentPostsFetching";
import { Suspense } from "react";

export default function BlogPage() {
  const RECENT_POSTS = 12;
  const { data: posts, isLoading } = useRecentPosts(RECENT_POSTS) as {
    data?: Post[];
    isLoading: boolean;
  };

  return (
    <>
      <Suspense
        fallback={
          <div className="h-screen flex items-center justify-center">
            Loading...
          </div>
        }
      >
        <BlogCard data={posts} isLoading={isLoading} />
        <Footer />
      </Suspense>
    </>
  );
}
