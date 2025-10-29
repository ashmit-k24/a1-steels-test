"use client";

import AboutUsBanner from "@/components/Molecules/AboutUsPage/aboutUsBanner";
import { usePageBySlug } from "@/providers/slugDataFetching";
import React from "react";
import { usePathname } from "next/navigation";
import MeetOurTeam from "@/components/Molecules/AboutUsPage/meetOurTeam";
import WhyOurTeamStandsOut from "@/components/Molecules/AboutUsPage/whyOurTeamStandsOut";

const AboutUsPageOrg = () => {
  const slug = usePathname().split("/").pop();
  const { data: pageData, isLoading } = usePageBySlug(slug);

  return (
    <>
      <AboutUsBanner data={pageData} />
      {!isLoading && (
        <>
          <MeetOurTeam data={pageData} />
          <WhyOurTeamStandsOut />
        </>
      )}
    </>
  );
};

export default AboutUsPageOrg;
