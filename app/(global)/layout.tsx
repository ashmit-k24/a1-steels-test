import type { Metadata } from "next";
import "@/styles/globals.css";
import "@/styles/globals.scss";
import Navbar from "@/components/Organisms/Navbar/Navbar";
import { ContextProvider } from "@/providers/contextProvider";
import { ToasterProvider } from "@/providers/ToasterProvider";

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
  },
};
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`antialiased`} suppressHydrationWarning>
        <ContextProvider>
          <Navbar />
          <main className="mt-[66px] lg:mt-0">{children}</main>
          <ToasterProvider />
        </ContextProvider>
      </body>
    </html>
  );
}
