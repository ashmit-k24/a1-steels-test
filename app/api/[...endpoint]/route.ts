import axios from "axios";
import { NextRequest, NextResponse } from "next/server";

const MAX_BODY_SIZE = 5 * 1024 * 1024; // 5MB limit
const ALLOWED_METHODS = ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"];
const ALLOWED_HEADERS = ["Content-Type", "Authorization", "Accept"];

function getCORSHeaders(resHeaders: Headers = new Headers()) {
  resHeaders.set("Access-Control-Allow-Origin", "*"); // For a generic proxy, * is often used, but should be restricted in strict prod envs
  resHeaders.set("Access-Control-Allow-Methods", ALLOWED_METHODS.join(", "));
  resHeaders.set("Access-Control-Allow-Headers", ALLOWED_HEADERS.join(", "));
  return resHeaders;
}

function getErrorStatus(e: unknown): number {
  if (axios.isAxiosError(e)) {
    return e.response?.status || 502;
  }
  return (e as { status?: number })?.status || 502;
}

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
    if (hasBody) {
      // Basic size validation
      const contentLength = parseInt(
        req.headers.get("content-length") || "0",
        10,
      );
      if (contentLength > MAX_BODY_SIZE) {
        return NextResponse.json(
          {
            error: "Payload Too Large",
            message: "Request body exceeds size limit.",
          },
          { status: 413 },
        );
      }

      if (headers["content-type"]?.includes("application/json")) {
        data = await req.json().catch(() => undefined);
      }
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

    // Apply CORS headers to the successful response
    getCORSHeaders(res.headers);

    return res;
  } catch (e: unknown) {
    // Log minimal info to avoid exposing internals or sensitive data in logs
    const status = getErrorStatus(e);
    console.error(`Proxy API Error: ${status} on ${req.nextUrl.pathname}`);

    // Standardized secure error response
    const res = NextResponse.json(
      {
        error: "Internal Server Error",
        message: "An unexpected error occurred during the proxy request.",
      },
      { status },
    );

    getCORSHeaders(res.headers);
    return res;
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

export async function OPTIONS() {
  const res = new NextResponse(null, { status: 204 });
  getCORSHeaders(res.headers);
  return res;
}
