"use client";

import AboutUsBanner from "@/components/Molecules/AboutUsPage/aboutUsBanner";
import { usePageBySlug } from "@/providers/slugDataFetching";
import React from "react";
import MeetOurTeam from "@/components/Molecules/AboutUsPage/meetOurTeam";
import WhyOurTeamStandsOut from "@/components/Molecules/AboutUsPage/whyOurTeamStandsOut";
import TakePride from "@/components/Molecules/AboutUsPage/TakePride";
import type { PageRecord } from "@/types/page";

interface AboutUsPageOrgProps {
  slug?: string;
  initialPageData?: PageRecord | null;
}

const AboutUsPageOrg = ({
  slug = "about-us",
  initialPageData = null,
}: AboutUsPageOrgProps) => {
  const hasServerData = initialPageData !== null;
  const { data: pageData, isLoading } = usePageBySlug(slug, {
    enabled: !hasServerData,
  });
  const resolvedPageData = initialPageData ?? pageData;
  const shouldShowSections = hasServerData || !isLoading;

  return (
    <>
      <AboutUsBanner
        data={resolvedPageData}
        isLoading={!hasServerData && isLoading}
      />
      {shouldShowSections && (
        <>
          <MeetOurTeam data={resolvedPageData} />
          <WhyOurTeamStandsOut data={resolvedPageData} />
          <TakePride data={resolvedPageData} />
        </>
      )}
    </>
  );
};

export default AboutUsPageOrg;
