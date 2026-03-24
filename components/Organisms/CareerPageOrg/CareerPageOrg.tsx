"use client";
import React from "react";
import { usePageBySlug } from "@/providers/slugDataFetching";
import CareerBanner from "@/components/Molecules/CareerBanner/CareerBanner";
import WhyWorkWithUs from "@/components/Molecules/CareerComp/WhyWorkWithUs";
import CareerCta from "@/components/Molecules/CareerComp/CareerCta";
interface CareerPageOrgProps {
  slug?: string;
}

export default function CareerPageOrg({ slug = "career" }: CareerPageOrgProps) {
  const { data: pageData } = usePageBySlug(slug);

  return (
    <>
      <CareerBanner data={pageData} />
      <WhyWorkWithUs data={pageData} />
      <CareerCta data={pageData} />
    </>
  );
}
