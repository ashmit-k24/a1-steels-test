"use client";
import React from "react";
import { usePageBySlug } from "@/providers/slugDataFetching";
import CareerBanner from "@/components/Molecules/CareerBanner/CareerBanner";
import { usePathname } from "next/navigation";
import WhyWorkWithUs from "@/components/Molecules/CareerComp/WhyWorkWithUs";
import CareerCta from "@/components/Molecules/CareerComp/CareerCta";

export default function CareerPageOrg() {
  const slug = usePathname().split("/").pop();
  const { data: pageData, isLoading } = usePageBySlug(slug);

  return (
    <>
      <CareerBanner data={pageData} />
      {/* {!isLoading && (
        <> */}
      <WhyWorkWithUs data={pageData} />
      <CareerCta data={pageData} />
      {/* </>
      )}  */}
    </>
  );
}
