import ContactPage from "@/components/Pages/ContactPage";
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

  const data = await getPageData("contact-us");

  return getMetaTags(data || {}, BASE_URL, true);
}

export default async function page() {
  const queryClient = new QueryClient();

  // Prefetch Contact Page Data
  await queryClient.prefetchQuery({
    queryKey: pageQueryKey("contact-us"),
    queryFn: () => fetchPage("contact-us").then(normalizePageData),
  });

  // Prefetch Footer Data
  await queryClient.prefetchQuery({
    queryKey: pageQueryKey("footer"),
    queryFn: () => fetchPage("footer").then(normalizePageData),
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <div>
        <ContactPage />
      </div>
    </HydrationBoundary>
  );
}
