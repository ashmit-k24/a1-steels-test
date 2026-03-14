"use client";

import { frontendAxios } from "@/config/axios";
import { useQuery } from "@tanstack/react-query";

interface NavbarData {
  id: number;
  slug: string;
  title: string;
  acf?: Record<string, unknown>;
  [key: string]: unknown;
}

interface AxiosResponse<T> {
  data: T;
}

export const useNavbarData = () => {
  const fetchNavbarData = async (): Promise<NavbarData> => {
    try {
      const response: AxiosResponse<unknown> =
        await frontendAxios.get("/pages?slug=navbar");

      if (!response || !response.data || !Array.isArray(response.data)) {
        throw new Error("Unexpected response format");
      }

      const firstItem = response.data[0];

      if (typeof firstItem !== "object" || firstItem === null) {
        throw new Error("Navbar data not found or invalid structure");
      }

      return firstItem as NavbarData;
    } catch (error: unknown) {
      console.error("Failed to fetch navbar data:", error);

      if (error instanceof Error) {
        throw error;
      }

      throw new Error("Unknown error while fetching navbar data");
    }
  };

  return useQuery<NavbarData, Error>({
    queryKey: ["navbarData"],
    queryFn: fetchNavbarData,
    staleTime: 1000 * 60 * 30,
    gcTime: 1000 * 60 * 60,
    refetchOnMount: false,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
  });
};
