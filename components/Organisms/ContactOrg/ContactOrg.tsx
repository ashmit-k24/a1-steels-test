"use client";
import React from "react";
import { usePageBySlug } from "@/providers/slugDataFetching";
import ContactBanner from "@/components/Molecules/ContactComp/ContactBanner";
import ConstructionMaterials from "@/components/Molecules/ContactComp/ConstructionMaterials";
import type { PageRecord } from "@/types/page";

interface ContactOrgProps {
  slug?: string;
  initialPageData?: PageRecord | null;
}

export default function ContactOrg({
  slug = "contact-us",
  initialPageData = null,
}: ContactOrgProps) {
  const hasServerData = initialPageData !== null;
  const { data: pageData } = usePageBySlug(slug, {
    enabled: !hasServerData,
  });
  const resolvedPageData = initialPageData ?? pageData;

  if (!resolvedPageData) return <div className="h-screen"></div>;
  return (
    <>
      <ContactBanner data={resolvedPageData} />
      <ConstructionMaterials data={resolvedPageData} />
    </>
  );
}
