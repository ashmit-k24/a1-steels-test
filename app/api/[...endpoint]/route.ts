import axios from "axios";
import { NextRequest, NextResponse } from "next/server";

function removeFrontEndAPIBaseURL(url: string): string {
  const FRONT_END_API_URL = "/api";
  if (!url.startsWith(FRONT_END_API_URL)) throw new Error("Invalid endpoint");

  const withoutPrefix = url.replace(new RegExp(`^${FRONT_END_API_URL}`), "");

  const base = (process.env.BACKEND_V1_API_ENDPOINT || "").replace(/\/+$/, "");
  return base + withoutPrefix;
}

async function proxyRequest(req: NextRequest) {
  try {
    const { pathname, search } = req.nextUrl;
    const method = req.method.toUpperCase();
    if (!pathname) throw new Error("Invalid URL");

    const upstreamUrl = removeFrontEndAPIBaseURL(pathname + search);
    const hasBody = !["GET", "HEAD"].includes(method);

    const headers: Record<string, string> = {};

    for (const h of ["accept", "content-type", "authorization"]) {
      const v = req.headers.get(h);
      if (v) headers[h] = v;
    }

    const xff = req.headers.get("x-forwarded-for");
    if (xff) headers["x-forwarded-for"] = xff;

    let data: unknown = undefined;
    if (hasBody && headers["content-type"]?.includes("application/json")) {
      data = await req.json().catch(() => undefined);
    }

    const resp = await axios({
      method,
      url: upstreamUrl,
      headers,
      data,
      withCredentials: true,
      validateStatus: () => true,
    });

    const res = NextResponse.json(resp.data ?? null, { status: resp.status });

    //  Add WordPress pagination headers if this is a /posts API call
    if (pathname.includes("/posts")) {
      const total = resp.headers["x-wp-total"];
      const totalPages = resp.headers["x-wp-totalpages"];

      if (total) res.headers.set("X-WP-Total", total);
      if (totalPages) res.headers.set("X-WP-TotalPages", totalPages);

      // Optional: Expose them for client-side access
      res.headers.set(
        "Access-Control-Expose-Headers",
        "X-WP-Total, X-WP-TotalPages",
      );
    }

    return res;
  } catch (e: unknown) {
    const err = e as
      | {
          response?: { status?: number; data?: unknown };
          status?: number;
          message?: unknown;
        }
      | undefined;
    const status = err?.response?.status ?? err?.status ?? 502;
    const message =
      err && typeof err.message === "string" ? err.message : String(e);
    const payload = err?.response?.data ?? {
      error: "Upstream request failed",
      detail: message,
    };
    console.error("Proxy API Error:", status, message);
    return NextResponse.json(payload, { status });
  }
}

export async function GET(req: NextRequest) {
  return proxyRequest(req);
}
export async function POST(req: NextRequest) {
  return proxyRequest(req);
}
export async function PUT(req: NextRequest) {
  return proxyRequest(req);
}
export async function DELETE(req: NextRequest) {
  return proxyRequest(req);
}
export async function PATCH(req: NextRequest) {
  return proxyRequest(req);
}
