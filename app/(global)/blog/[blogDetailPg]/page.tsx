import React from "react";
import { Metadata } from "next";
import BlogDetailPage from "@/components/Organisms/BlogDetail/blogDetail";
import { getDetailPageData } from "@/lib/getMetaSeo";
import { getMetaTags } from "@/lib/getMetaTags";
// import { notFound } from "next/navigation"; // Uncomment if you want 404 handling

// Route params type for /blog/[blogDetailPg]
interface BlogDetailPgParams {
  blogDetailPg: string;
}

interface BlogDetailPgProps {
  params: Promise<BlogDetailPgParams>;
}

/**
 * Dynamic metadata for blog detail pages
 */
export async function generateMetadata({
  params,
}: BlogDetailPgProps): Promise<Metadata> {
  const baseSiteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "";
  // Ensure no trailing slash and then append /blog
  const siteUrl = `${baseSiteUrl.replace(/\/$/, "")}/blog`;

  const { blogDetailPg } = await params;
  const slug = blogDetailPg;

  const data = await getDetailPageData("posts", slug);

  return getMetaTags(data ?? {}, siteUrl, true);
}

const BlogDetailPg = async ({ params }: BlogDetailPgProps) => {
  const { blogDetailPg } = await params;
  const slug = blogDetailPg;

  return (
    <>
      <BlogDetailPage params={slug} />
    </>
  );
};

export default BlogDetailPg;
