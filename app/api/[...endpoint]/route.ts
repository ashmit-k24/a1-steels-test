import axios from "axios";
import { NextRequest, NextResponse } from "next/server";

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
  return process.env.BACKEND_V1_API_ENDPOINT + url.replace(regex, "");
}

async function proxyRequest(req: NextRequest) {
  try {
    // Get pathname and query string from the request URL
    const { pathname, search } = req.nextUrl;
    const method = req.method;
    const headers = Object.fromEntries(req.headers);
    const body = await req.json().catch(() => ({}));

    if (!pathname) throw new Error("Invalid URL");

    const fullUrl = pathname + search;
    const backendEndpoint = removeFrontEndAPIBaseURL(fullUrl);

    const forwardHeaders = {
      "content-type": headers["content-type"] || "application/json",
      authorization: headers["authorization"],
    };

    const response = await axios({
      method,
      url: backendEndpoint,
      headers: forwardHeaders,
      data: body,
      responseType: "json",
      withCredentials: true,
    });

    // Ensure the response data is not undefined
    const responseData = response.data || {};
    Object.keys(responseData).forEach((key) => {
      if (responseData[key] === undefined) {
        responseData[key] = null;
      }
      if (Array.isArray(responseData[key]) && responseData[key].length === 0) {
        responseData[key] = [];
      }
    });

    return NextResponse.json(responseData, {
      status: response.status,
      headers: {
        "Content-Type": "application/json",
      },
    });
  } catch (error) {
    console.error("Proxy API Error:", error);
    return NextResponse.json({ error: "Request failed" }, { status: 500 });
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
