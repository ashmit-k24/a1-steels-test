/**
 * Shared helpers
 */
type FetchOptions = {
  revalidate?: number;
  tags?: string[];
  cache?: RequestCache;
};

type NextInit = RequestInit & {
  next?: { revalidate?: number; tags?: string[] };
};

function makeFetchInit(options?: FetchOptions): NextInit {
  const init: NextInit = {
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

export async function getPageData(slug: string, options?: FetchOptions) {
  const apiBase = process.env.BACKEND_V1_API_ENDPOINT;
  if (!apiBase) return null;

  const url = makeUrl(apiBase, "pages", { slug });

  try {
    const res = await fetch(url, makeFetchInit(options));

    if (!res.ok) {
      return null;
    }

    return res.json();
  } catch (err) {
    return null;
  }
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
