import type { Metadata } from "next";
import "@/styles/globals.css";
import "@/styles/globals.scss";
import Navbar from "@/components/Organisms/Navbar/Navbar";
import { ContextProvider } from "@/providers/contextProvider";
import { ToasterProvider } from "@/providers/ToasterProvider";
import type { PageRecord } from "@/types/page";
import {
  fetchPage,
  normalizePageData,
  pageQueryKey,
} from "@/providers/slugDataFetching";
import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from "@tanstack/react-query";
import { GoogleAnalytics } from "@next/third-parties/google";
import Script from "next/script";

export const metadata: Metadata = {
  title: "Quality Steel Products and Structural Supply | A1 Steels",
  description:
    "A1 Steels offers top-quality structural steel, tubes, bars, and mesh for construction and industry. Reliable materials for every project.",
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://a1-steels.vercel.app",
  ),
  other: {
    "apple-mobile-web-app-title": "A1 Steels",
    "google-site-verification": "6S-xIyhuSo1ihvPgWw2VFvFd2U0Dvyf3VWjPdh4HvaA",
  },
};
export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const queryClient = new QueryClient();
  let initialNavbarData: PageRecord | null = null;

  try {
    const navbarPayload = await fetchPage("navbar");
    initialNavbarData = normalizePageData(navbarPayload);
    queryClient.setQueryData(pageQueryKey("navbar"), initialNavbarData);
    queryClient.setQueryData(["navbarData"], initialNavbarData);
  } catch {
    queryClient.setQueryData(pageQueryKey("navbar"), null);
    queryClient.setQueryData(["navbarData"], null);
  }

  return (
    <html lang="en">
      <body className={`antialiased`} suppressHydrationWarning>
        <ContextProvider>
          <HydrationBoundary state={dehydrate(queryClient)}>
            <Navbar initialNavbarData={initialNavbarData} />
            <main className="mt-[66px] xl:mt-0">{children}</main>
            <ToasterProvider />
          </HydrationBoundary>
        </ContextProvider>

        <Script id="dt-widget" strategy="afterInteractive">
          {`(function (w, d, s, o, f, js, fjs) {
              w[o] =
                w[o] ||
                function () {
                  (w[o].q = w[o].q || []).push(arguments);
                };
              (js = d.createElement(s)), (fjs = d.getElementsByTagName(s)[0]);
              js.id = o;
              js.src = f;
              js.async = 1;
              fjs.parentNode.insertBefore(js, fjs);
            })(window, document, "script", "dt", "https://d3r49s2alut4u1.cloudfront.net/js/widget.js");
            dt("init", {
              crmWidgetId: "53c215e0-5b8c-438f-9e30-6801d28a9f32",
              companyName: "A1 Steel",
              companyLogoUrl: "",
              phoneNumber: "919150069745"
            });`}
        </Script>
        <GoogleAnalytics gaId={`${process.env.NEXT_PUBLIC_GA_ID}`} />
      </body>
    </html>
  );
}
