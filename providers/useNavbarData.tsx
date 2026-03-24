"use client";

import {
  fetchPage,
  normalizePageData,
  pageQueryKey,
} from "@/providers/slugDataFetching";
import type { PageRecord } from "@/types/page";
import { useQuery } from "@tanstack/react-query";

interface NavbarData {
  id: number;
  slug: string;
  title: string;
  acf?: Record<string, unknown>;
  [key: string]: unknown;
}

export const useNavbarData = (initialNavbarData?: PageRecord | null) => {
  const fetchNavbarData = async (): Promise<NavbarData | null> => {
    const payload = await fetchPage("navbar");
    const normalized = normalizePageData(payload);
    return normalized as NavbarData | null;
  };

  return useQuery<NavbarData | null, Error>({
    queryKey: ["navbarData"],
    queryFn: fetchNavbarData,
    enabled: !initialNavbarData,
    initialData: (initialNavbarData ?? undefined) as NavbarData | undefined,
    staleTime: 1000 * 60 * 30,
    gcTime: 1000 * 60 * 60,
    refetchOnMount: false,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
  });
};
