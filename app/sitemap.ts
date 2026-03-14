import { MetadataRoute } from "next";

export const revalidate = 3600;

const baseUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://a1-steels.vercel.app"
).replace(/\/$/, "");

type ProductItem = {
  id: number;
  slug: string;
  title: string;
  "product-cat": string;
};

type CategoryNode = {
  slug: string;
  products?: ProductItem[];
};

type CategoryBlock = {
  slug: string;
  children: Record<string, CategoryNode>;
};

type ProductsByCategoryResponse = Record<string, CategoryBlock>;

type HiddenCategoryItem = {
  category_slug?: string;
};

type NavbarPageData = {
  acf?: {
    navbar_section?: {
      hidden_category?: HiddenCategoryItem[];
    };
  };
};

interface WpPost {
  slug: string;
  modified: string;
}

function getApiBase() {
  const configuredBase = process.env.BACKEND_V1_API_ENDPOINT?.replace(
    /\/$/,
    "",
  );

  if (configuredBase) {
    return configuredBase;
  }

  return `${baseUrl}/api`;
}

async function safeFetchJson<T>(url: string): Promise<T | null> {
  try {
    const response = await fetch(url, {
      next: { revalidate: 3600 },
    });

    if (!response.ok) {
      console.warn(
        `Sitemap: request failed for ${url} with ${response.status}`,
      );
      return null;
    }

    return (await response.json()) as T;
  } catch (error) {
    console.error(`Sitemap: request error for ${url}`, error);
    return null;
  }
}

function filterHiddenCategories(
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

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [staticRoutes, dynamicRoutes] = await Promise.all([
    getStaticRoutes(),
    getDynamicRoutes(),
  ]);

  return [...staticRoutes, ...dynamicRoutes];
}

async function getStaticRoutes(): Promise<MetadataRoute.Sitemap> {
  const entries: string[] = [
    "/",
    "/about-us",
    "/career",
    "/calculator",
    "/blog",
    "/contact-us",
    "/couplers",
    "/cut-and-bend-bars",
    "/bar-bending-schedule",
  ];

  const now = new Date();

  return entries.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: route === "/" ? 1.0 : 0.8,
  }));
}

async function getDynamicRoutes(): Promise<MetadataRoute.Sitemap> {
  const urls: MetadataRoute.Sitemap = [];
  const apiBase = getApiBase();

  const [categoryData, posts, navbarPages] = await Promise.all([
    safeFetchJson<ProductsByCategoryResponse>(
      `${apiBase}/products-by-category`,
    ),
    safeFetchJson<WpPost[]>(
      `${apiBase}/posts?per_page=100&_fields=slug,modified`,
    ),
    safeFetchJson<NavbarPageData[]>(`${apiBase}/pages?slug=navbar`),
  ]);

  const hiddenCategorySlugs =
    navbarPages?.[0]?.acf?.navbar_section?.hidden_category
      ?.map((item) => item.category_slug?.trim().toLowerCase())
      .filter((slug): slug is string => Boolean(slug)) ?? [];

  const filteredCategoryData = categoryData
    ? filterHiddenCategories(categoryData, hiddenCategorySlugs)
    : null;

  if (filteredCategoryData) {
    Object.values(filteredCategoryData).forEach((parentCat) => {
      const parentSlug = parentCat.slug;

      Object.values(parentCat.children || {}).forEach((subCat) => {
        (subCat.products || []).forEach((product) => {
          const productUrl =
            parentSlug === "products-by-category"
              ? `${baseUrl}/${product.slug}`
              : `${baseUrl}/${parentSlug}/${product.slug}`;

          urls.push({
            url: productUrl,
            lastModified: new Date(),
            priority: 0.8,
          });
        });
      });
    });
  }

  if (posts) {
    posts.forEach((post) => {
      urls.push({
        url: `${baseUrl}/blog/${post.slug}`,
        lastModified: new Date(post.modified),
        priority: 0.6,
      });
    });
  }

  return urls;
}
