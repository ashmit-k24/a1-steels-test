import React from "react";
import AboutUsPageOrg from "../Organisms/AboutUsPageOrg/AboutUsPageOrg";
import Footer from "../Organisms/Footer/Footer";
import type { PageRecord } from "@/types/page";

interface AboutUsPageProps {
  initialPageData?: PageRecord | null;
  initialFooterData?: PageRecord | null;
}

const AboutUsPage = ({
  initialPageData = null,
  initialFooterData = null,
}: AboutUsPageProps) => {
  return (
    <>
      <AboutUsPageOrg initialPageData={initialPageData} />
      <Footer initialFooterData={initialFooterData} />
    </>
  );
};

export default AboutUsPage;
