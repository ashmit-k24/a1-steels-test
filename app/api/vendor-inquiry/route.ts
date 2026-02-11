import { sendVendorInquiryEmailToAdmin } from "@/email-template/vendor-inquiry";
import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

// Types
interface VendorInquiryRequest {
  dealerName: string;
  mobile: string;
  city: string;
  gst?: string;
}

// Validation
function validateVendorInquiry(data: Partial<VendorInquiryRequest>): {
  isValid: boolean;
  missingFields: string[];
} {
  const missingFields: string[] = [];

  if (
    !data.dealerName ||
    typeof data.dealerName !== "string" ||
    data.dealerName.trim().length < 2
  ) {
    missingFields.push("dealerName");
  }

  if (
    !data.mobile ||
    typeof data.mobile !== "string" ||
    !/^\d{10}$/.test(data.mobile.trim())
  ) {
    missingFields.push("mobile");
  }

  if (
    !data.city ||
    typeof data.city !== "string" ||
    data.city.trim().length < 2
  ) {
    missingFields.push("city");
  }

  if (
    data.gst &&
    typeof data.gst === "string" &&
    data.gst.trim().length > 0 &&
    !/^\d{2}[A-Z]{5}\d{4}[A-Z]{1}[A-Z\d]{1}[Z]{1}[A-Z\d]{1}$/.test(
      data.gst.trim().toUpperCase(),
    )
  ) {
    missingFields.push("gst (invalid format)");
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
    const { isValid, missingFields } = validateVendorInquiry(body);

    if (!isValid) {
      return NextResponse.json(
        {
          error: `Missing or invalid required fields: ${missingFields.join(", ")}`,
        },
        { status: 400 },
      );
    }

    const { dealerName, mobile, city, gst } = body as VendorInquiryRequest;

    const sanitizedData = {
      dealerName: sanitizeHtml(dealerName.trim()),
      mobile: sanitizeHtml(mobile.trim()),
      city: sanitizeHtml(city.trim()),
      gst: gst ? sanitizeHtml(gst.trim()) : undefined,
    };

    const transporter = createTransporter();
    await transporter.verify();

    await transporter.sendMail({
      from: `"${process.env.MAIL_FROM_NAME || "A1 Steels"}" <${process.env.MAIL_FROM_ADDRESS}>`,
      to: `${process.env.MAIL_ADMIN_EMAIL}`,
      subject: `New Dealer Inquiry from ${sanitizedData.dealerName}`,
      html: sendVendorInquiryEmailToAdmin(
        sanitizedData.dealerName,
        sanitizedData.mobile,
        sanitizedData.city,
        sanitizedData.gst,
      ),
    });

    transporter.close();

    return NextResponse.json({
      success: true,
      message: "Dealer inquiry submitted successfully",
    });
  } catch (error) {
    console.error("Vendor inquiry API error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}
