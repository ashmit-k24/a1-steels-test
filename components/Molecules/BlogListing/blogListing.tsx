"use client";

import BlogCard from "@/components/Molecules/BlogListing/BlogCard";
import Footer from "@/components/Organisms/Footer/Footer";
// import { useRecentPosts } from "@/providers/recentPostsFetching";
import { Suspense } from "react";
import BlogBanner from "../../Organisms/BlogListing/BlogBanner";

export default function BlogListing() {
  // const RECENT_POSTS = 12;
  // const { data: posts, isLoading } = useRecentPosts(RECENT_POSTS) as {
  //   data?: Post[];
  //   isLoading: boolean;
  // };

  return (
    <>
      <Suspense
        fallback={
          <div className="h-screen flex items-center justify-center">
            Loading...
          </div>
        }
      >
        <BlogBanner
          data={{
            acf: undefined,
          }}
        />
        <BlogCard />
        <Footer />
      </Suspense>
    </>
  );
}
