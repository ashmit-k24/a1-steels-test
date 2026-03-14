"use client";
import React from "react";
import { usePageBySlug } from "@/providers/slugDataFetching";
import { usePathname } from "next/navigation";
import ContactBanner from "@/components/Molecules/ContactComp/ContactBanner";
import ConstructionMaterials from "@/components/Molecules/ContactComp/ConstructionMaterials";

export default function ContactOrg() {
  const slug = usePathname().split("/").pop();
  const { data: pageData } = usePageBySlug(slug);

  if (!pageData) return <div className="h-screen"></div>;
  return (
    <>
      <ContactBanner data={pageData} />
      <ConstructionMaterials data={pageData} />
    </>
  );
}
