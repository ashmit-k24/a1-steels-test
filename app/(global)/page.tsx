import HomePage from "@/components/Pages/HomePage";
import { getPageData } from "@/lib/getMetaSeo";
import { getMetaTags } from "@/lib/getMetaTags";
import { Metadata } from "next";
import { notFound } from "next/navigation";

export async function generateMetadata(): Promise<Metadata> {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "";
  const BASE_URL = `${siteUrl}`.replace(/\/$/, "");

  const data = await getPageData("home");

  return getMetaTags(data || {}, BASE_URL, true);
}

export default async function Home() {
  const data = await getPageData("home");
  if (!data || data.length === 0) {
    notFound();
  }
  return (
    <>
      <HomePage />
    </>
  );
}
