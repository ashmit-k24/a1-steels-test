import axios from "axios";
import { NextRequest, NextResponse } from "next/server";
import { sanitizeApiMessage } from "@/utils/sanitizeApiMessage";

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

interface EnquiryRequestBody {
  fullName: string;
  phone: string;
  zipCode: string;
  message?: string;
}

interface SalesforceErrorItem {
  message?: string;
  errorCode?: string;
  fields?: string[];
}

function validateEnquiry(data: Partial<EnquiryRequestBody>): {
  isValid: boolean;
  missingFields: string[];
} {
  const missingFields: string[] = [];

  if (
    !data.fullName ||
    typeof data.fullName !== "string" ||
    /\d/.test(data.fullName.trim()) ||
    data.fullName.trim().length > 50
  ) {
    missingFields.push("fullName");
  }

  if (!data.phone || typeof data.phone !== "string") {
    missingFields.push("phone");
  } else if (!/^\d{10}$/.test(data.phone.trim())) {
    missingFields.push("phone");
  }

  if (
    !data.zipCode ||
    typeof data.zipCode !== "string" ||
    !/^\d{6}$/.test(data.zipCode.trim())
  ) {
    missingFields.push("zipCode");
  }

  return { isValid: missingFields.length === 0, missingFields };
}

function checkRequiredEnvVars(vars: string[]) {
  const missingVars: string[] = [];

  for (const envVar of vars) {
    const value = process.env[envVar];
    if (!value || value.trim().length === 0) {
      missingVars.push(envVar);
    }
  }

  if (missingVars.length > 0) {
    throw new Error(
      `Missing required environment variables: ${missingVars.join(", ")}`,
    );
  }
}

function normalizeExternalErrorMessage(message: string): string {
  const decoded = message
    .replace(/&quot;/g, '"')
    .replace(/&#x27;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&")
    .trim();

  return decoded.replace(/^"(.*)"$/, "$1");
}

function formatSalesforceError(errorText: string): string {
  try {
    const parsed = JSON.parse(errorText) as
      | SalesforceErrorItem[]
      | SalesforceErrorItem;
    const errors = Array.isArray(parsed) ? parsed : [parsed];
    const firstError = errors[0];

    if (!firstError) {
      return "Failed to submit enquiry to Salesforce";
    }

    const fields =
      Array.isArray(firstError.fields) && firstError.fields.length > 0
        ? `: ${firstError.fields.join(", ")}`
        : "";

    if (firstError.message) {
      return normalizeExternalErrorMessage(`${firstError.message}${fields}`);
    }

    if (firstError.errorCode) {
      return normalizeExternalErrorMessage(`${firstError.errorCode}${fields}`);
    }
  } catch {
    if (errorText.trim()) {
      return normalizeExternalErrorMessage(errorText);
    }
  }

  return "Failed to submit enquiry to Salesforce";
}

function splitFullName(fullName: string) {
  const trimmedName = fullName.trim();
  const firstSpaceIndex = trimmedName.indexOf(" ");

  if (firstSpaceIndex === -1) {
    return {
      firstName: trimmedName,
      lastName: trimmedName,
    };
  }

  const firstName = trimmedName.slice(0, firstSpaceIndex).trim();
  const lastName = trimmedName.slice(firstSpaceIndex + 1).trim() || firstName;

  return {
    firstName,
    lastName,
  };
}

async function handleEnquiry(req: NextRequest) {
  const body = (await req.json()) as Partial<EnquiryRequestBody>;
  const { isValid, missingFields } = validateEnquiry(body);

  if (!isValid) {
    return NextResponse.json(
      {
        error: `Missing or invalid required fields: ${missingFields.join(", ")}`,
      },
      { status: 400 },
    );
  }

  checkRequiredEnvVars([
    "SALESFORCE_LEAD_URL",
    "SALESFORCE_ACCESS_TOKEN",
    "SALESFORCE_LEAD_COMPANY",
    "SALESFORCE_LEAD_LAST_NAME",
  ]);

  const sanitizedData = {
    fullName: sanitizeApiMessage(body.fullName!.trim()),
    phone: sanitizeApiMessage(body.phone!.trim()),
    zipCode: sanitizeApiMessage(body.zipCode!.trim()),
    message: body.message ? sanitizeApiMessage(body.message.trim()) : "",
  };
  const splitName = splitFullName(sanitizedData.fullName);

  const salesforceResponse = await fetch(process.env.SALESFORCE_LEAD_URL!, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.SALESFORCE_ACCESS_TOKEN!}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      FirstName: splitName.firstName,
      LastName: splitName.lastName,
      Company: process.env.SALESFORCE_LEAD_COMPANY,
      Phone: sanitizedData.phone,
      Zip_Code__c: sanitizedData.zipCode,
      Description: sanitizedData.message || undefined,
    }),
    cache: "no-store",
  });

  if (!salesforceResponse.ok) {
    const errorText = await salesforceResponse.text();
    console.error("Salesforce lead API error:", errorText);

    return NextResponse.json(
      { error: formatSalesforceError(errorText) },
      { status: 502 },
    );
  }

  return NextResponse.json({
    success: true,
    message: "Enquiry submitted successfully",
  });
}

async function proxyRequest(req: NextRequest) {
  try {
    const { pathname, search } = req.nextUrl;
    const method = req.method.toUpperCase();
    if (!pathname) throw new Error("Invalid URL");

    if (pathname === "/api/enquiry" && method === "POST") {
      return handleEnquiry(req);
    }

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
