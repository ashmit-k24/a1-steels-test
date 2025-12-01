"use client";

import AboutUsBanner from "@/components/Molecules/AboutUsPage/aboutUsBanner";
import { usePageBySlug } from "@/providers/slugDataFetching";
import React from "react";
import { usePathname } from "next/navigation";
import Footer from "../Footer/Footer";
import BbsCombined from "@/components/Molecules/BarBendingScheduleComp/Bbs";
import TechnologySection from "@/components/Molecules/BarBendingScheduleComp/TechnologySection";

const BarBendingScheduleOrg = () => {
  const slug = usePathname().split("/").pop();
  const { data: pageData, isLoading } = usePageBySlug(slug);

  return (
    <>
      <AboutUsBanner data={pageData} isLoading={isLoading} />
      <BbsCombined data={pageData} />
      <TechnologySection data={pageData} />
      <Footer />
    </>
  );
};

export default BarBendingScheduleOrg;
