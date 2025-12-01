import BlogListing from "@/components/Molecules/BlogListing/blogListing";
import { Suspense } from "react";
import { getPageData } from "@/lib/getMetaSeo";
import { getMetaTags } from "@/lib/getMetaTags";
import { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "";
  const BASE_URL = `${siteUrl}`.replace(/\/$/, "");

  const data = await getPageData("blog");

  return getMetaTags(data || {}, BASE_URL, true);
}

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
