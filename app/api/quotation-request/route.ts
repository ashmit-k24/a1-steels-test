import { sendQuotationRequestEmailToAdmin } from "@/email-template/quotation-request";
import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

// Types
interface QuotationItem {
  title: string;
  specs?: Record<string, string | undefined>;
  brand?: string;
  quantity: number;
  totalWeight?: number | null;
}

interface QuotationRequestBody {
  fullName: string;
  phone: string;
  zipCode: string;
  items: QuotationItem[];
}

// Validation
function validateQuotationRequest(data: Partial<QuotationRequestBody>): {
  isValid: boolean;
  missingFields: string[];
} {
  const missingFields: string[] = [];

  if (
    !data.fullName ||
    typeof data.fullName !== "string" ||
    data.fullName.trim().length < 2
  ) {
    missingFields.push("fullName");
  }

  if (!data.phone || typeof data.phone !== "string") {
    missingFields.push("phone");
  } else {
    const digits = data.phone.replace(/[\s\-\(\)\+]/g, "");
    if (!/^\d{10,15}$/.test(digits)) {
      missingFields.push("phone");
    }
  }

  if (
    !data.zipCode ||
    typeof data.zipCode !== "string" ||
    !/^[a-zA-Z0-9\s\-]{4,10}$/.test(data.zipCode.trim())
  ) {
    missingFields.push("zipCode");
  }

  if (!data.items || !Array.isArray(data.items) || data.items.length === 0) {
    missingFields.push("items");
  }

  return { isValid: missingFields.length === 0, missingFields };
}

// Sanitize HTML
function sanitizeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#x27;")
    .replace(/\//g, "&#x2F;");
}

// Env var checker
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

// Create transporter
function createTransporter() {
  checkRequiredEnvVars([
    "MAIL_HOST",
    "MAIL_PORT",
    "MAIL_USERNAME",
    "MAIL_PASSWORD",
    "MAIL_FROM_ADDRESS",
  ]);

  return nodemailer.createTransport({
    host: process.env.MAIL_HOST,
    port: Number(process.env.MAIL_PORT),
    secure: Number(process.env.MAIL_PORT) === 465,
    auth: {
      user: process.env.MAIL_USERNAME,
      pass: process.env.MAIL_PASSWORD,
    },
    tls: { rejectUnauthorized: false },
    connectionTimeout: 10000,
    greetingTimeout: 5000,
  });
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { isValid, missingFields } = validateQuotationRequest(body);

    if (!isValid) {
      return NextResponse.json(
        {
          error: `Missing or invalid required fields: ${missingFields.join(", ")}`,
        },
        { status: 400 },
      );
    }

    const { fullName, phone, zipCode, items } = body as QuotationRequestBody;

    const sanitizedData = {
      fullName: sanitizeHtml(fullName.trim()),
      phone: sanitizeHtml(phone.trim()),
      zipCode: sanitizeHtml(zipCode.trim()),
      items: items.map((item) => ({
        title: sanitizeHtml(item.title),
        specs: item.specs
          ? Object.fromEntries(
              Object.entries(item.specs).map(([k, v]) => [
                sanitizeHtml(k),
                v ? sanitizeHtml(v) : undefined,
              ]),
            )
          : undefined,
        brand: item.brand ? sanitizeHtml(item.brand) : undefined,
        quantity: item.quantity,
        totalWeight: item.totalWeight,
      })),
    };

    const transporter = createTransporter();
    await transporter.verify();

    await transporter.sendMail({
      from: `"${process.env.MAIL_FROM_NAME || "A1 Steels"}" <${process.env.MAIL_FROM_ADDRESS}>`,
      to: `${process.env.MAIL_ADMIN_EMAIL}`,
      subject: `New Quotation Request from ${sanitizedData.fullName}`,
      html: sendQuotationRequestEmailToAdmin(
        sanitizedData.fullName,
        sanitizedData.phone,
        sanitizedData.zipCode,
        sanitizedData.items,
      ),
    });

    transporter.close();

    return NextResponse.json({
      success: true,
      message: "Quotation request submitted successfully",
    });
  } catch (error) {
    console.error("Quotation request API error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}
