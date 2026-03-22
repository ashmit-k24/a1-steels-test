import BlogListing from "@/components/Molecules/BlogListing/blogListing";
import { getPageData } from "@/lib/getMetaSeo";
import { getMetaTags } from "@/lib/getMetaTags";
import { Metadata } from "next";
import { frontendAxios } from "@/config/axios";
import { fetchPosts } from "@/providers/blogDataFetching";
import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from "@tanstack/react-query";
import {
  fetchPage,
  normalizePageData,
  pageQueryKey,
} from "@/providers/slugDataFetching";
import type { PageRecord } from "@/types/page";

const BLOGS_PER_PAGE = 6;

type BlogPageProps = {
  searchParams: Promise<{ page?: string }>;
};

export async function generateMetadata(): Promise<Metadata> {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "";
  const BASE_URL = `${siteUrl}`.replace(/\/$/, "");

  const data = await getPageData("blog");

  return getMetaTags(data || {}, BASE_URL, true);
}

export default async function BlogPage({ searchParams }: BlogPageProps) {
  const params = await searchParams;
  const currentPage = Math.max(1, Number(params.page) || 1);
  const offset = (currentPage - 1) * BLOGS_PER_PAGE;

  const queryClient = new QueryClient();
  let initialPostsData: Awaited<ReturnType<typeof fetchPosts>> | undefined;
  let initialFooterData: PageRecord | null = null;

  try {
    initialPostsData = await fetchPosts(
      frontendAxios,
      currentPage,
      BLOGS_PER_PAGE,
      offset,
    );
    queryClient.setQueryData(
      ["Posts", currentPage, BLOGS_PER_PAGE, offset],
      initialPostsData,
    );
  } catch {
    queryClient.setQueryData(
      ["Posts", currentPage, BLOGS_PER_PAGE, offset],
      undefined,
    );
  }

  try {
    const footerPayload = await fetchPage("footer");
    initialFooterData = normalizePageData(footerPayload);
    queryClient.setQueryData(pageQueryKey("footer"), initialFooterData);
  } catch {
    queryClient.setQueryData(pageQueryKey("footer"), null);
  }

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <BlogListing
        initialPage={currentPage}
        initialPostsData={initialPostsData}
        initialFooterData={initialFooterData}
      />
    </HydrationBoundary>
  );
}
