import RecentPosts from "@/components/Molecules/BlogListing/RecentPosts";
import { Suspense } from "react";

export default async function BlogPage() {
  return (
    <>
      <Suspense
        fallback={
          <div className="h-screen flex items-center justify-center">
            Loading...
          </div>
        }
      >
        <RecentPosts isLoading={false} />
      </Suspense>
    </>
  );
}
