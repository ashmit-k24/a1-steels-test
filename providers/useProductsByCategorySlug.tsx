import { frontendAxios } from "@/config/axios";
import { useQuery } from "@tanstack/react-query";
import type { ProductDetailsData } from "@/types/product";

type AnyParams = Record<string, unknown>;

/**
 * Fetches products by product-cat slug
 * Example endpoint: /wp-json/wp/v2/products?product-cat_slug=acc-blocks
 */
export const fetchProductsSlug = async (
  slug: string,
  params: AnyParams = {},
): Promise<ProductDetailsData[]> => {
  if (!slug) return []; // avoid hitting API with empty slug
  const res = await frontendAxios.get("/products", {
    params: {
      slug: slug,
      ...params,
    },
  });

  if (Array.isArray(res.data)) {
    return res.data as ProductDetailsData[];
  }

  if (res.data && typeof res.data === "object") {
    return [res.data as ProductDetailsData];
  }

  return [];
};

/**
 * React Query hook to get products by category slug
 */
export const useProductsSlug = (
  slug: string,
  params: AnyParams = {},
  options?: {
    enabled?: boolean;
    initialData?: ProductDetailsData[];
  },
) =>
  useQuery<ProductDetailsData[]>({
    queryKey: ["products", slug, params],
    queryFn: () => fetchProductsSlug(slug, params),
    enabled: options?.enabled ?? !!slug, // only run if slug exists
    initialData: options?.initialData,
  });
