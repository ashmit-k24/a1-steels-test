"use client";

import React from "react";
import { usePageBySlug } from "@/providers/slugDataFetching";
import AboutUsBanner from "@/components/Molecules/AboutUsPage/aboutUsBanner";
import { usePathname } from "next/navigation";
import TheProblem from "@/components/Molecules/CouplerComp/TheProblem";

const CouplersPageOrg = () => {
  const slug = usePathname().split("/").pop();
  const { data: pageData, isLoading } = usePageBySlug(slug);
  return (
    <>
      <AboutUsBanner data={pageData} />
      <TheProblem />
    </>
  );
};

export default CouplersPageOrg;
