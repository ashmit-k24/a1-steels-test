"use client";

import AboutUsBanner from "@/components/Molecules/AboutUsPage/aboutUsBanner";
import { usePageBySlug } from "@/providers/slugDataFetching";
import React from "react";
import MeetOurTeam from "@/components/Molecules/AboutUsPage/meetOurTeam";
import WhyOurTeamStandsOut from "@/components/Molecules/AboutUsPage/whyOurTeamStandsOut";
import TakePride from "@/components/Molecules/AboutUsPage/TakePride";

interface AboutUsPageOrgProps {
  slug?: string;
}

const AboutUsPageOrg = ({ slug = "about-us" }: AboutUsPageOrgProps) => {
  const { data: pageData, isLoading } = usePageBySlug(slug);

  return (
    <>
      <AboutUsBanner data={pageData} isLoading={isLoading} />
      {!isLoading && pageData && (
        <>
          <MeetOurTeam data={pageData} />
          <WhyOurTeamStandsOut data={pageData} />
          <TakePride data={pageData} />
        </>
      )}
    </>
  );
};

export default AboutUsPageOrg;
