import { useQuery } from "@tanstack/react-query";
import { frontendAxios } from "@/config/axios";
import type { ApiEnvelope, PagePayload, PageRecord } from "@/types/page";

type QueryPageData = ReturnType<typeof JSON.parse>;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isApiEnvelope(value: unknown): value is ApiEnvelope<unknown> {
  return (
    isRecord(value) &&
    ("success" in value || "data" in value || "message" in value)
  );
}

function isPageRecordArray(value: unknown): value is PageRecord[] {
  return Array.isArray(value) && value.every((item) => isRecord(item));
}

function toPagePayload(value: unknown): PagePayload {
  if (value === null) {
    return null;
  }

  if (isRecord(value)) {
    return value;
  }

  if (isPageRecordArray(value)) {
    return value;
  }

  return null;
}

export const pageQueryKey = (pageName: string) => ["page", pageName] as const;

export function normalizePageData(payload: PagePayload): PageRecord | null {
  if (Array.isArray(payload)) {
    return payload[0] ?? null;
  }

  return payload;
}

export const fetchPage = async (pageName: string): Promise<PagePayload> => {
  if (!pageName) {
    return null;
  }

  const res = await frontendAxios.get<unknown>("/pages", {
    params: { slug: pageName },
  });

  if (res.status < 200 || res.status >= 300) {
    throw new Error(
      `Failed to fetch page "${pageName}" (status ${res.status})`,
    );
  }

  const payload = res.data;

  if (isApiEnvelope(payload)) {
    if (payload.success === false) {
      throw new Error(payload.message || `Failed to fetch page "${pageName}"`);
    }

    return toPagePayload(payload.data ?? null);
  }

  return toPagePayload(payload);
};

export const getPageBySlug = async (slug: unknown): Promise<QueryPageData> => {
  const payload = await fetchPage(typeof slug === "string" ? slug : "");
  return normalizePageData(payload) as QueryPageData;
};

/** React Query hook */
export const usePageBySlug = (
  slug: unknown,
  options?: {
    enabled?: boolean;
    staleTime?: number;
  },
) => {
  const pageName = typeof slug === "string" ? slug : "";
  const isEnabled = options?.enabled ?? Boolean(pageName);

  return useQuery<QueryPageData, Error>({
    queryKey: pageQueryKey(pageName),
    queryFn: () => getPageBySlug(pageName),
    enabled: isEnabled,
    staleTime: options?.staleTime ?? 1000 * 60 * 10,
  });
};
