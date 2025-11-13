// src/queries/useProductsSlug.ts
import { useQuery } from "@tanstack/react-query";
import { frontendAxios } from "@/config/axios";

type AnyParams = Record<string, unknown>;

/**
 * Fetches products by product-cat slug
 * Example endpoint: /wp-json/wp/v2/products?product-cat_slug=acc-blocks
 */
export const fetchProductsSlug = async (
  slug: string,
  params: AnyParams = {},
) => {
  if (!slug) return []; // avoid hitting API with empty slug
  const res = await frontendAxios.get("/products", {
    params: {
      slug: slug,
      ...params,
    },
  });
  return res.data as unknown;
};

/**
 * React Query hook to get products by category slug
 */
export const useProductsSlug = (slug: string, params: AnyParams = {}) =>
  useQuery({
    queryKey: ["products", slug, params],
    queryFn: () => fetchProductsSlug(slug, params),
    enabled: !!slug, // only run if slug exists
  });
