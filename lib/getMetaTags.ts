import { IMAGE_URLS } from "@/constants/images.constants";
import { Metadata } from "next";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function extractSeoNode(seoData: any): any {
  if (!seoData) return null;
  if (Array.isArray(seoData)) {
    return seoData[0] ?? null;
  }
  if (seoData.page) {
    return seoData.page;
  }

  if (seoData.data) {
    if (Array.isArray(seoData.data)) {
      return seoData.data[0] ?? null;
    }
    return seoData.data;
  }
  return seoData;
}

export function getMetaTags(
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  seoData: any,
  baseUrl?: string,
  shouldIndex: boolean = true,
): Metadata {
  const node = extractSeoNode(seoData) || {};

  // Try multiple possible shapes for Yoast-like SEO
  const yoast = node.yoast_head_json ?? node.yoast ?? node.seo ?? null;

  const isProd =
    process.env.APP_ENV === "prod" || process.env.APP_ENV === "production";

  const slug = node.slug || "";
  const canonicalUrl =
    slug === "" || slug === "home" || slug === "home-page"
      ? baseUrl?.replace(/\/$/, "")
      : `${baseUrl?.replace(/\/$/, "")}/${slug}`;

  // Helper function to ensure absolute URLs
  const makeAbsoluteUrl = (url: string | undefined): string | undefined => {
    if (!url) return undefined;

    // Already absolute
    if (url.startsWith("http://") || url.startsWith("https://")) {
      return url;
    }

    // Make relative URLs absolute
    if (baseUrl) {
      const cleanBaseUrl = baseUrl.replace(/\/$/, "");
      const cleanUrl = url.startsWith("/") ? url : `/${url}`;
      return `${cleanBaseUrl}${cleanUrl}`;
    }

    return url;
  };

  // For debugging – you can remove later
  console.log("getting seo title", yoast?.title);

  // Pick best image with absolute URL conversion
  const featuredUrl = makeAbsoluteUrl(
    node.featured_image_url || node.featuredImage?.url,
  );
  const yoastImages = yoast?.og_image;
  const firstOgImageUrl =
    Array.isArray(yoastImages) && yoastImages.length > 0
      ? makeAbsoluteUrl(yoastImages[0]?.url)
      : undefined;

  const imageUrl = firstOgImageUrl || featuredUrl || IMAGE_URLS.PLACEHOLDER;

  const metadata: Metadata = {
    title: yoast?.title || node.title || "Steel365",
    description:
      yoast?.description || yoast?.og_description || node.excerpt || "Steel365",
    robots: {
      index: Boolean(isProd && shouldIndex),
      follow: Boolean(
        isProd &&
          shouldIndex &&
          (yoast?.robots?.follow ? yoast.robots.follow === "follow" : true), // default to true in prod when indexing
      ),
    },

    alternates: {
      canonical: canonicalUrl,
    },

    openGraph: {
      url: canonicalUrl,
      title: yoast?.og_title || yoast?.title || node.title || "Steel365",
      description:
        yoast?.og_description ||
        yoast?.description ||
        node.excerpt ||
        "Steel365",
      siteName: yoast?.og_site_name || "Steel365",
      type: yoast?.og_type || "website",
      locale: yoast?.og_locale || "en_US",
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
        },
      ],
    },

    twitter: {
      card: yoast?.twitter_card || "summary_large_image",
      title: yoast?.twitter_title || yoast?.title || node.title || "Steel365",
      description:
        yoast?.twitter_description ||
        yoast?.description ||
        yoast?.og_description ||
        node.excerpt ||
        "Steel365",
      images: [yoast?.twitter_image || imageUrl],
    },
  };

  return metadata;
}
