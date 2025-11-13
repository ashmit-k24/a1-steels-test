// src/queries/useProductCategories.ts
import { useQuery, UseQueryResult } from "@tanstack/react-query";
import { frontendAxios } from "@/config/axios";

// ---------- Types ----------

// Type for the query parameters
export type ProductCatParams = {
  page?: number;
  per_page?: number;
  search?: string;
  parent?: number;
  hide_empty?: boolean;
  order?: "asc" | "desc";
  orderby?:
    | "name"
    | "id"
    | "include"
    | "slug"
    | "term_group"
    | "description"
    | "count";
};

// ✅ ACF subfield structure for featured image
export interface ACFImage {
  url: string;
  title?: string;
  alt?: string;
}

export interface ProductCategoryACF {
  featured_image?: ACFImage;
}

// ✅ Type for a single product category (taxonomy term)
export interface ProductCategory {
  id: number;
  count: number;
  description: string;
  link: string;
  name: string;
  slug: string;
  taxonomy: string;
  acf?: ProductCategoryACF; // Include ACF field here
}

// The API returns an array of ProductCategory
export type ProductCategoriesResponse = ProductCategory[];

// ---------- Fetcher ----------
export const fetchProductCategories = async (
  params: ProductCatParams = {},
): Promise<ProductCategoriesResponse> => {
  const res = await frontendAxios.get<ProductCategoriesResponse>(
    "/product-cat",
    {
      params: {
        _fields: "id,count,description,link,name,slug,taxonomy,acf", // ✅ include acf
        ...params,
      },
    },
  );
  return res.data;
};

// ---------- React Query Hook ----------
export const useProductCategories = (
  params: ProductCatParams = {},
): UseQueryResult<ProductCategoriesResponse, Error> =>
  useQuery({
    queryKey: ["product-cat", params],
    queryFn: () => fetchProductCategories(params),
  });
