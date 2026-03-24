"use client";
import React from "react";
import { usePageBySlug } from "@/providers/slugDataFetching";
import ContactBanner from "@/components/Molecules/ContactComp/ContactBanner";
import ConstructionMaterials from "@/components/Molecules/ContactComp/ConstructionMaterials";
interface ContactOrgProps {
  slug?: string;
}

export default function ContactOrg({ slug = "contact-us" }: ContactOrgProps) {
  const { data: pageData } = usePageBySlug(slug);

  if (!pageData) return <div className="h-screen"></div>;
  return (
    <>
      <ContactBanner data={pageData} />
      <ConstructionMaterials data={pageData} />
    </>
  );
}
