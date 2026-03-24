import CouplersPage from "@/components/Pages/CouplersPage";
import React from "react";
import { getPageData } from "@/lib/getMetaSeo";
import { getMetaTags } from "@/lib/getMetaTags";
import { Metadata } from "next";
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

export async function generateMetadata(): Promise<Metadata> {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "";
  const BASE_URL = `${siteUrl}`.replace(/\/$/, "");

  const data = await getPageData("couplers");

  return getMetaTags(data || {}, BASE_URL, true);
}

export default async function page() {
  const queryClient = new QueryClient();

  // Prefetch Couplers Page Data
  await queryClient.prefetchQuery({
    queryKey: pageQueryKey("couplers"),
    queryFn: () => fetchPage("couplers").then(normalizePageData),
  });

  // Prefetch Footer Data
  await queryClient.prefetchQuery({
    queryKey: pageQueryKey("footer"),
    queryFn: () => fetchPage("footer").then(normalizePageData),
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <div>
        <CouplersPage />
      </div>
    </HydrationBoundary>
  );
}
