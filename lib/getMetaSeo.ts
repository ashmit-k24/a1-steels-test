/**
 * Shared helpers
 */
type FetchOptions = {
  /** Revalidate window in seconds (ISR). If omitted, defaults to "no-store" (always fresh). */
  revalidate?: number;
  /** Revalidation tags for on-demand invalidation via revalidateTag(). */
  tags?: string[];
  /** Override cache mode explicitly if needed. Defaults to 'no-store'. */
  cache?: RequestCache; // 'no-store' | 'force-cache' | ...
};

type NextInit = RequestInit & {
  next?: { revalidate?: number; tags?: string[] };
};

function makeFetchInit(options?: FetchOptions): NextInit {
  const init: NextInit = {
    // Default: always fetch fresh so you see API changes immediately
    cache: options?.cache ?? "no-store",
  };

  if (options?.revalidate !== undefined || options?.tags) {
    init.next = {};
    if (options.revalidate !== undefined)
      init.next.revalidate = options.revalidate;
    if (options.tags) init.next.tags = options.tags;
  }

  return init;
}

function makeUrl(
  base: string,
  path: string,
  query?: Record<string, string | number>,
) {
  let url = `${base.replace(/\/$/, "")}/${path.replace(/^\//, "")}`;
  if (query && Object.keys(query).length > 0) {
    const qs = new URLSearchParams(
      Object.entries(query).map(([k, v]) => [k, String(v)]),
    ).toString();
    url += `?${qs}`;
  }
  return url;
}

/**
 * Fetch a list of “pages” entries by slug.
 * If BACKEND_V1_API_ENDPOINT is not set, returns null (no throw),
 * allowing Next.js to build successfully.
 */
export async function getPageData(slug: string, options?: FetchOptions) {
  const apiBase = process.env.BACKEND_V1_API_ENDPOINT;
  if (!apiBase) return null;

  const url = makeUrl(apiBase, "pages", {
    slug: encodeURIComponent(slug),
  });
  const res = await fetch(url, makeFetchInit(options));

  if (!res.ok) {
    throw new Error(
      `Failed to fetch page data for slug="${slug}" (status ${res.status})`,
    );
  }

  return res.json();
}

/**
 * Fetch a detail‐page endpoint (e.g. “terms‐and‐conditions”, “privacy‐policy”, etc.) by slug.
 * If BACKEND_V1_API_ENDPOINT is not set, returns null.
 */
export async function getDetailPageData(
  type: string,
  slug: string,
  options?: FetchOptions,
) {
  const apiBase = process.env.BACKEND_V1_API_ENDPOINT;
  if (!apiBase) return null;

  const url = makeUrl(apiBase, type, {
    slug: encodeURIComponent(slug),
  });
  const res = await fetch(url, makeFetchInit(options));

  if (!res.ok) {
    throw new Error(
      `Failed to fetch detail page data for type="${type}", slug="${slug}" (status ${res.status})`,
    );
  }

  return res.json();
}

/**
 * Fetch a single‐endpoint page (e.g. “contact‐sales”, “brand‐guidelines”, etc.).
 * If BACKEND_V1_API_ENDPOINT is not set, returns null.
 *
 * @param type   API path segment, e.g. 'contact-sales'
 * @param params Optional query params
 * @param options Optional caching/revalidation settings
 */
export async function getSingleEndpointPage(
  type: string,
  params?: Record<string, string | number>,
  options?: FetchOptions,
) {
  const apiBase = process.env.BACKEND_V1_API_ENDPOINT;
  if (!apiBase) return null;

  const url = makeUrl(apiBase, type, params);
  const res = await fetch(url, makeFetchInit(options));

  if (!res.ok) {
    throw new Error(
      `Failed to fetch single endpoint page for type="${type}" (status ${res.status})`,
    );
  }

  return res.json();
}
