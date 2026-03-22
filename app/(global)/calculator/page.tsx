import CalculatorPage from "@/components/Pages/CalculatorPage";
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

type PageProps = {
  searchParams: Promise<{ type?: string }>;
};

export async function generateMetadata(): Promise<Metadata> {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "";
  const BASE_URL = `${siteUrl}`.replace(/\/$/, "");

  const data = await getPageData("calculator");

  return getMetaTags(data || {}, BASE_URL, true);
}

const page = async ({ searchParams }: PageProps) => {
  const params = await searchParams;
  const queryClient = new QueryClient();
  let initialFooterData: PageRecord | null = null;

  try {
    const footerPayload = await fetchPage("footer");
    initialFooterData = normalizePageData(footerPayload);
    queryClient.setQueryData(pageQueryKey("footer"), initialFooterData);
  } catch {
    queryClient.setQueryData(pageQueryKey("footer"), null);
  }

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <CalculatorPage
        initialType={params.type}
        initialFooterData={initialFooterData}
      />
    </HydrationBoundary>
  );
};

export default page;
