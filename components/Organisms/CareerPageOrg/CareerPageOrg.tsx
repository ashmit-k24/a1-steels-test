"use client";
import React from "react";
import { usePageBySlug } from "@/providers/slugDataFetching";
import CareerBanner from "@/components/Molecules/CareerBanner/CareerBanner";
import WhyWorkWithUs from "@/components/Molecules/CareerComp/WhyWorkWithUs";
import CareerCta from "@/components/Molecules/CareerComp/CareerCta";
import type { PageRecord } from "@/types/page";

interface CareerPageOrgProps {
  slug?: string;
  initialPageData?: PageRecord | null;
}

export default function CareerPageOrg({
  slug = "career",
  initialPageData = null,
}: CareerPageOrgProps) {
  const hasServerData = initialPageData !== null;
  const { data: pageData } = usePageBySlug(slug, {
    enabled: !hasServerData,
  });
  const resolvedPageData = initialPageData ?? pageData;

  return (
    <>
      <CareerBanner data={resolvedPageData} />
      <WhyWorkWithUs data={resolvedPageData} />
      <CareerCta data={resolvedPageData} />
    </>
  );
}
