// app/sitemap.ts
import { MetadataRoute } from "next";

export const revalidate = 3600; // cache sitemap for 1 hour
// export const dynamic = "force-static"; // removed to allow dynamic fetching in production if env vars are present

const baseUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://a1-steels.vercel.app"
).replace(/\/$/, "");

/* ============================================================================
   TYPES
============================================================================ */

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

interface WpPost {
  slug: string;
  modified: string;
}

/* ============================================================================
   MAIN EXPORT
============================================================================ */

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [staticRoutes, dynamicRoutes] = await Promise.all([
    getStaticRoutes(),
    getDynamicRoutes(),
  ]);

  return [...staticRoutes, ...dynamicRoutes];
}

/* ============================================================================
   STATIC ROUTES
============================================================================ */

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

/* ============================================================================
   DYNAMIC ROUTES
============================================================================ */

async function getDynamicRoutes(): Promise<MetadataRoute.Sitemap> {
  const urls: MetadataRoute.Sitemap = [];
  const apiBase = process.env.BACKEND_V1_API_ENDPOINT;

  if (!apiBase) {
    console.warn(
      "Sitemap: BACKEND_V1_API_ENDPOINT is not defined. Returning empty dynamic routes.",
    );
    return urls;
  }

  try {
    // 1. Fetch Products
    const productsRes = await fetch(`${apiBase}/products-by-category`, {
      next: { revalidate: 3600 },
    });

    if (productsRes.ok) {
      const categoryData =
        (await productsRes.json()) as ProductsByCategoryResponse;

      Object.values(categoryData).forEach((parentCat) => {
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

    // 2. Fetch Blog Posts
    const postsRes = await fetch(
      `${apiBase}/posts?per_page=100&_fields=slug,modified`,
      {
        next: { revalidate: 3600 },
      },
    );

    if (postsRes.ok) {
      const posts = (await postsRes.json()) as WpPost[];
      posts.forEach((post) => {
        urls.push({
          url: `${baseUrl}/blog/${post.slug}`,
          lastModified: new Date(post.modified),
          priority: 0.6,
        });
      });
    }
  } catch (err) {
    console.error("Sitemap generation error:", err);
  }

  // Log successful route count for debugging
  console.log(`Sitemap: Generated ${urls.length} dynamic routes.`);

  return urls;
}
