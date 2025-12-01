"use client";
import React from "react";
import { usePageBySlug } from "@/providers/slugDataFetching";
import { usePathname } from "next/navigation";
import ContactBanner from "@/components/Molecules/ContactComp/ContactBanner";
import ConstructionMaterials from "@/components/Molecules/ContactComp/ConstructionMaterials";

export default function ContactOrg() {
  const slug = usePathname().split("/").pop();
  const { data: pageData, isLoading } = usePageBySlug(slug);

  return (
    <>
      <ContactBanner data={pageData} />
      <ConstructionMaterials data={pageData} />
    </>
  );
}
