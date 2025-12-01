// app/sitemap.ts
import { MetadataRoute } from "next";

export const revalidate = 3600; // cache sitemap for 1 hour
export const dynamic = "force-static"; // generate/cached statically

const baseUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://a1-steels.vercel.app"
).replace(/\/$/, ""); // no trailing slash

/* ============================================================================
   TYPES
============================================================================ */

interface DynamicRouteConfig {
  route: string;
  apiEndpoint: string;
  param: string;
  recursive?: boolean;
  excludeRoutes?: string[];
}

interface WpItem {
  id?: number;
  slug?: string;
  modified?: string;
  parent?: number;
  [key: string]: unknown;
}

/* ============================================================================
   CONFIG
============================================================================ */

const dynamicRoutesConfig: DynamicRouteConfig[] = [
  {
    route: "/blog",
    apiEndpoint: "posts", // ✅ use your posts endpoint (same as getDetailPageData("posts", slug))
    param: "slug",
  },
  {
    route: "/about-us",
    apiEndpoint: "about-us",
    param: "slug",
  },
  {
    route: "/add-to-cart",
    apiEndpoint: "add-to-cart",
    param: "slug",
  },
  {
    route: "/bar-bending-schedule",
    apiEndpoint: "bar-bending-schedule",
    param: "slug",
  },
  // ❌ removed duplicate blog entry with apiEndpoint: "blog"
  {
    route: "/calculator",
    apiEndpoint: "calculator",
    param: "slug",
  },
  {
    route: "/career",
    apiEndpoint: "career",
    param: "slug",
  },
  {
    route: "/contact-us",
    apiEndpoint: "contact-us",
    param: "slug",
  },
  {
    route: "/couplers",
    apiEndpoint: "couplers",
    param: "slug",
  },
  {
    route: "/cut-and-bend-bars",
    apiEndpoint: "cut-and-bend-bars",
    param: "slug",
  },
];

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
    "/about",
    "/add-to-cart",
    "/bar-bending-schedule",
    "/blog",
    "/calculator",
    "/career",
    "/contact-us",
    "/couplers",
    "/cut-and-bend-bars",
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
   SIMPLE COLLECTION FETCHER (BACKEND)
============================================================================ */

async function fetchWPCollection(
  endpoint: string,
  options?: {
    perPage?: number;
    maxPages?: number;
    fields?: string[];
  },
): Promise<WpItem[]> {
  // ✅ Use the same backend env as getPageData / getDetailPageData
  const apiBase = process.env.BACKEND_V1_API_ENDPOINT;
  if (!apiBase) {
    return [];
  }

  const perPage = options?.perPage ?? 100;
  const maxPages = options?.maxPages ?? 10;
  const fields = options?.fields ?? ["id", "slug", "modified", "parent"];

  const _fields = fields.join(",");
  const allItems: WpItem[] = [];

  for (let page = 1; page <= maxPages; page++) {
    const url = `${apiBase}/${endpoint}?per_page=${perPage}&page=${page}&_fields=${encodeURIComponent(
      _fields,
    )}`;

    const res = await fetch(url, {
      cache: "force-cache",
      next: { revalidate: 3600 },
    });

    if (!res.ok) break;

    const pageItems = (await res.json()) as WpItem[];

    if (!Array.isArray(pageItems) || pageItems.length === 0) {
      break;
    }

    allItems.push(...pageItems);

    if (pageItems.length < perPage) {
      // last page
      break;
    }
  }

  return allItems;
}

/* ============================================================================
   DYNAMIC ROUTES
============================================================================ */

async function getDynamicRoutes(): Promise<MetadataRoute.Sitemap> {
  const urls: MetadataRoute.Sitemap = [];

  await Promise.all(
    dynamicRoutesConfig.map(async (config) => {
      try {
        const fields = ["id", config.param, "modified", "slug", "parent"];

        const items = await fetchWPCollection(config.apiEndpoint, {
          perPage: 100,
          maxPages: 10,
          fields,
        });

        if (!Array.isArray(items) || items.length === 0) return;

        const excludeSet = new Set(
          (config.excludeRoutes ?? []).map((s) => s.toLowerCase()),
        );

        items.forEach((item) => {
          const raw =
            (item[config.param] as string | undefined) ?? item.slug ?? "";
          const slug = typeof raw === "string" ? raw : "";
          if (!slug) return;

          const slugLc = slug.toLowerCase();
          if (excludeSet.has(slugLc)) return;

          const isRoot =
            slugLc === config.route.replace(/^\//, "").toLowerCase();

          const url = isRoot
            ? `${baseUrl}${config.route}`
            : `${baseUrl}${config.route}/${slug}`;

          urls.push({
            url,
            lastModified: item.modified ? new Date(item.modified) : new Date(),
            priority: 0.8,
          });
        });
      } catch (err) {
        // eslint-disable-next-line no-console
        console.error(
          `Failed to fetch "${config.apiEndpoint}" for route ${config.route}`,
          err,
        );
      }
    }),
  );

  return urls;
}
