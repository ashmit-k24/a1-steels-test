// app/robots.ts
import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const isProduction =
    process.env.APP_ENV === "prod" || process.env.APP_ENV === "production";

  const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL || "https://a1-steels.vercel.app";

  if (isProduction) {
    return {
      rules: [
        {
          userAgent: "*",
          allow: "/",
        },
      ],
      sitemap: `${baseUrl.replace(/\/$/, "")}/sitemap.xml`,
    };
  }

  return {
    rules: [
      {
        userAgent: "*",
        disallow: "/",
      },
    ],
  };
}
