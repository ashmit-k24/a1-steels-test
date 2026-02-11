import { sendQuotationEmailToAdmin } from "@/email-template/calculator-quotation";
import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

// Types
interface CalculatorItem {
  title: string;
  subtitle?: string;
  quantity: number;
  totalWeightKg?: number;
}

interface QuotationRequest {
  fullName: string;
  phone: string;
  zipCode: string;
  items: CalculatorItem[];
}

// Enhanced validation
function validateQuotationRequest(data: Partial<QuotationRequest>): {
  isValid: boolean;
  missingFields: string[];
} {
  const requiredFields = ["fullName", "phone", "zipCode"];
  const missingFields = requiredFields.filter(
    (field) =>
      !data[field as keyof QuotationRequest] ||
      typeof data[field as keyof QuotationRequest] !== "string" ||
      (data[field as keyof QuotationRequest] as string).trim().length === 0,
  );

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

    const { fullName, phone, zipCode, items } = body as QuotationRequest;

    const sanitizedData = {
      fullName: sanitizeHtml(fullName.trim()),
      phone: sanitizeHtml(phone.trim()),
      zipCode: sanitizeHtml(zipCode.trim()),
      items: items.map((item) => ({
        title: sanitizeHtml(item.title),
        subtitle: item.subtitle ? sanitizeHtml(item.subtitle) : undefined,
        quantity: item.quantity,
        totalWeightKg: item.totalWeightKg,
      })),
    };

    const transporter = createTransporter();
    await transporter.verify();

    await transporter.sendMail({
      from: `"${process.env.MAIL_FROM_NAME || "A1 Steels Calculator"}" <${process.env.MAIL_FROM_ADDRESS}>`,
      to: `${process.env.MAIL_ADMIN_EMAIL}`,
      subject: `New Calculator Quotation Request from ${sanitizedData.fullName}`,
      html: sendQuotationEmailToAdmin(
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
    console.error("API error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}
