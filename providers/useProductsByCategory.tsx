import { frontendAxios } from "@/config/axios";
import { useNavbarData } from "@/providers/useNavbarData";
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

type HiddenCategoryItem = {
  category_slug?: string;
};

type NavbarData = {
  acf?: {
    navbar_section?: {
      hidden_category?: HiddenCategoryItem[];
    };
  };
};

export function getHiddenCategorySlugsFromNavbar(
  navbarData?: NavbarData | null,
): string[] {
  return (
    navbarData?.acf?.navbar_section?.hidden_category
      ?.map((item) => item.category_slug?.trim().toLowerCase())
      .filter((slug): slug is string => Boolean(slug)) ?? []
  );
}

export function filterHiddenCategories(
  data: ProductsByCategoryResponse,
  hiddenCategorySlugs: string[],
): ProductsByCategoryResponse {
  if (!hiddenCategorySlugs.length) {
    return data;
  }

  const hiddenSlugSet = new Set(
    hiddenCategorySlugs.map((slug) => slug.toLowerCase()),
  );

  return Object.fromEntries(
    Object.entries(data).filter(([, category]) => {
      return !hiddenSlugSet.has(category.slug.toLowerCase());
    }),
  );
}

/* ------------------------------------------------------------------
 * API function
 * ------------------------------------------------------------------*/

export async function fetchProductsByCategory(
  hiddenCategorySlugs: string[],
): Promise<ProductsByCategoryResponse> {
  try {
    const response = await frontendAxios.get<ProductsByCategoryResponse>(
      "/products-by-category",
    );
    return filterHiddenCategories(response.data, hiddenCategorySlugs);
  } catch (error) {
    console.error("Failed to fetch products by category", error);
    throw error;
  }
}

/* ------------------------------------------------------------------
 * TanStack Query Hook
 * ------------------------------------------------------------------*/

export function useProductsByCategory() {
  return useProductsByCategoryWithOptions();
}

export function useProductsByCategoryWithOptions(options?: {
  initialData?: ProductsByCategoryResponse;
  enabled?: boolean;
  hiddenCategorySlugs?: string[];
}) {
  const { data: navbarData } = useNavbarData();
  const typedNavbarData = navbarData as NavbarData | undefined;
  const derivedHidden = getHiddenCategorySlugsFromNavbar(typedNavbarData);
  const hiddenCategorySlugs = options?.hiddenCategorySlugs ?? derivedHidden;
  const isEnabled = options?.enabled ?? true;

  return useQuery<ProductsByCategoryResponse>({
    queryKey: ["products-by-category", hiddenCategorySlugs],
    queryFn: async () => {
      try {
        return await fetchProductsByCategory(hiddenCategorySlugs);
      } catch (error) {
        throw error;
      }
    },
    initialData: options?.initialData,
    enabled: isEnabled,
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
}
