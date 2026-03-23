import AboutUsPage from "@/components/Pages/AboutUsPage";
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
import type { PageRecord } from "@/types/page";

export async function generateMetadata(): Promise<Metadata> {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "";
  const BASE_URL = `${siteUrl}`.replace(/\/$/, "");

  const data = await getPageData("about-us");

  return getMetaTags(data || {}, BASE_URL, true);
}

const page = async () => {
  const queryClient = new QueryClient();

  // Prefetch About Us Page Data
  await queryClient.prefetchQuery({
    queryKey: pageQueryKey("about-us"),
    queryFn: () => fetchPage("about-us").then(normalizePageData),
  });

  // Prefetch Footer Data
  await queryClient.prefetchQuery({
    queryKey: pageQueryKey("footer"),
    queryFn: () => fetchPage("footer").then(normalizePageData),
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <AboutUsPage />
    </HydrationBoundary>
  );
};

export default page;
