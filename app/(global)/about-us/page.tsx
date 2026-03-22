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
  let initialPageData: PageRecord | null = null;
  let initialFooterData: PageRecord | null = null;

  try {
    const payload = await fetchPage("about-us");
    initialPageData = normalizePageData(payload);
    queryClient.setQueryData(pageQueryKey("about-us"), initialPageData);
  } catch {
    queryClient.setQueryData(pageQueryKey("about-us"), null);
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
      <AboutUsPage
        initialPageData={initialPageData}
        initialFooterData={initialFooterData}
      />
    </HydrationBoundary>
  );
};

export default page;
