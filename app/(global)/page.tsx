import HomePage from "@/components/Pages/HomePage";
import { getPageData } from "@/lib/getMetaSeo";
import { getMetaTags } from "@/lib/getMetaTags";
import { frontendAxios } from "@/config/axios";
import {
  fetchRecentPosts,
  type BlogPost,
} from "@/providers/recentPostsFetching";
import type { PageRecord } from "@/types/page";
import {
  fetchPage,
  normalizePageData,
  pageQueryKey,
} from "@/providers/slugDataFetching";
import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from "@tanstack/react-query";
import { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "";
  const BASE_URL = `${siteUrl}`.replace(/\/$/, "");

  const data = await getPageData("home");

  return getMetaTags(data || {}, BASE_URL, true);
}

export default async function Home() {
  const queryClient = new QueryClient();

  // Prefetch Home Page Data
  await queryClient.prefetchQuery({
    queryKey: pageQueryKey("home"),
    queryFn: () => fetchPage("home").then(normalizePageData),
  });

  // Prefetch Footer Data
  await queryClient.prefetchQuery({
    queryKey: pageQueryKey("footer"),
    queryFn: () => fetchPage("footer").then(normalizePageData),
  });

  // Prefetch Recent Posts
  await queryClient.prefetchQuery({
    queryKey: ["RecentPosts", 4, undefined],
    queryFn: () => fetchRecentPosts(frontendAxios, 4, null),
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <HomePage />
    </HydrationBoundary>
  );
}
