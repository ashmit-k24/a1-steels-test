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
  let initialHomeData: PageRecord | null = null;
  let initialFooterData: PageRecord | null = null;
  let initialRecentPosts: BlogPost[] = [];

  try {
    const homePayload = await fetchPage("home");
    initialHomeData = normalizePageData(homePayload);
    queryClient.setQueryData(pageQueryKey("home"), initialHomeData);
  } catch {
    queryClient.setQueryData(pageQueryKey("home"), null);
  }

  try {
    const footerPayload = await fetchPage("footer");
    initialFooterData = normalizePageData(footerPayload);
    queryClient.setQueryData(pageQueryKey("footer"), initialFooterData);
  } catch {
    queryClient.setQueryData(pageQueryKey("footer"), null);
  }

  try {
    initialRecentPosts = await fetchRecentPosts(frontendAxios, 4, null);
    queryClient.setQueryData(["RecentPosts", 4, null], initialRecentPosts);
  } catch {
    queryClient.setQueryData(["RecentPosts", 4, null], []);
  }

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <HomePage
        initialHomeData={initialHomeData}
        initialFooterData={initialFooterData}
        initialRecentPosts={initialRecentPosts}
      />
    </HydrationBoundary>
  );
}
