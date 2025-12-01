import BarBendingSchedulePage from "@/components/Pages/BarBendingSchedulePage";
import React from "react";
import { getPageData } from "@/lib/getMetaSeo";
import { getMetaTags } from "@/lib/getMetaTags";
import { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "";
  const BASE_URL = `${siteUrl}`.replace(/\/$/, "");

  const data = await getPageData("bar-bending-schedule");

  return getMetaTags(data || {}, BASE_URL, true);
}

const page = () => {
  return (
    <>
      <BarBendingSchedulePage />
    </>
  );
};

export default page;
