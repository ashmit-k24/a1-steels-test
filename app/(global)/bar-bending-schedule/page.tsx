import BarBendingSchedulePage from "@/components/Pages/BarBendingSchedulePage";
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
  const BASE_URL = siteUrl.replace(/\/$/, "");

  const data = await getPageData("bar-bending-schedule");

  return getMetaTags(data || {}, BASE_URL, true);
}

const page = async () => {
  const queryClient = new QueryClient();

  // Prefetch Bar Bending Schedule Page Data
  await queryClient.prefetchQuery({
    queryKey: pageQueryKey("bar-bending-schedule"),
    queryFn: () => fetchPage("bar-bending-schedule").then(normalizePageData),
  });

  // Prefetch Footer Data
  await queryClient.prefetchQuery({
    queryKey: pageQueryKey("footer"),
    queryFn: () => fetchPage("footer").then(normalizePageData),
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <BarBendingSchedulePage />
    </HydrationBoundary>
  );
};

export default page;
