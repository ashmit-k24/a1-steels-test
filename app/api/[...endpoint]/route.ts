import axios from "axios";
import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";

/**
 * Removes the base URL of the front end API from the passed URL,
 * including its query string, and prepends the BACKEND_V1_API_ENDPOINT.
 * @param url The complete URL (pathname + search params) of the Next.js API request
 * @returns The backend endpoint URL
 */
function removeFrontEndAPIBaseURL(url: string): string {
  const FRONT_END_API_URL = "/api";

  if (!url.startsWith(FRONT_END_API_URL)) {
    throw new Error("Invalid endpoint");
  }

  const regex = new RegExp(`^${FRONT_END_API_URL}`);
  return (process.env.BACKEND_V1_API_ENDPOINT || "") + url.replace(regex, "");
}

async function proxyRequest(req: NextRequest) {
  try {
    const { pathname, search } = req.nextUrl;
    const method = req.method.toUpperCase();
    if (!pathname) throw new Error("Invalid URL");

    const fullUrl = pathname + search;
    const backendEndpoint = removeFrontEndAPIBaseURL(fullUrl);

    const hasBody = !["GET", "HEAD"].includes(method);

    const forwardHeaders: Record<string, string> = {};
    const accept = req.headers.get("accept");
    const contentType = req.headers.get("content-type");
    const auth = req.headers.get("authorization");
    const cookie = req.headers.get("cookie");

    if (accept) forwardHeaders["accept"] = accept;
    if (hasBody && contentType) forwardHeaders["content-type"] = contentType; // only when sending a body
    if (auth) forwardHeaders["authorization"] = auth;
    if (cookie) forwardHeaders["cookie"] = cookie;

    let data: unknown = undefined;
    if (hasBody) {
      data = await req.json().catch(() => undefined);
    }

    const response = await axios({
      method,
      url: backendEndpoint,
      headers: forwardHeaders,
      data,
      responseType: "json",
      withCredentials: true,
      validateStatus: () => true,
    });

    const responseData = response.data ?? null;

    return NextResponse.json(responseData, {
      status: response.status,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error: unknown) {
    const upstream = error as {
      response?: { status?: number; data?: unknown };
      status?: number;
      message?: string;
    };

    const status = upstream.response?.status || upstream.status || 502;

    const payload = upstream.response?.data || {
      error: "Upstream request failed",
      detail: upstream.message ?? String(error),
    };

    console.error("Proxy API Error:", status, upstream.message || error);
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
