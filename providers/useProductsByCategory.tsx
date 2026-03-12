import { frontendAxios } from "@/config/axios";
import { useQuery } from "@tanstack/react-query";

/* ------------------------------------------------------------------
 * Types
 * ------------------------------------------------------------------*/

export type ProductItem = {
  id: number;
  slug: string;
  title: string;
  "product-cat": string;
  menubar_icon?: string | null;
  featured_image: string | null;
};

export type CategoryNode = {
  id: number;
  slug: string;
  title: string;
  products?: ProductItem[];
};

export type CategoryBlock = {
  id: number;
  slug: string;
  title: string;
  children: Record<string, CategoryNode>;
};

export type ProductsByCategoryResponse = Record<string, CategoryBlock>;

/* ------------------------------------------------------------------
 * API function
 * ------------------------------------------------------------------*/

async function fetchProductsByCategory(): Promise<ProductsByCategoryResponse> {
  try {
    const response = await frontendAxios.get<ProductsByCategoryResponse>(
      "/products-by-category",
    );
    return response.data;
  } catch (error) {
    console.error("Failed to fetch products by category", error);
    throw error;
  }
}

/* ------------------------------------------------------------------
 * TanStack Query Hook
 * ------------------------------------------------------------------*/

export function useProductsByCategory() {
  return useQuery<ProductsByCategoryResponse>({
    queryKey: ["products-by-category"],
    queryFn: async () => {
      try {
        return await fetchProductsByCategory();
      } catch (error) {
        throw error;
      }
    },
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
}
