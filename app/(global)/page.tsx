import HomePage from "@/components/Pages/HomePage";
import { getPageData } from "@/lib/getMetaSeo";
import { getMetaTags } from "@/lib/getMetaTags";
import { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "";
  const BASE_URL = `${siteUrl}`.replace(/\/$/, "");

  const data = await getPageData("home");

  return getMetaTags(data || {}, BASE_URL, true);
}

export default async function Home() {
  return (
    <>
      <HomePage />
    </>
  );
}
