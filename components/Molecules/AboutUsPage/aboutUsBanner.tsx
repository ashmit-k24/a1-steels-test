"use client";

import { Skeleton } from "@/components/ui/skeleton";
import { SanitizeHtml } from "@/utils/sanitizeHtml";
import React from "react";

interface ACFImage {
  url: string;
  title?: string;
  alt?: string;
}

interface ACFSubSection {
  small_title?: string;
  title?: string;
  description?: string;
}

interface ACFCardGridSection {
  image_column?: ACFImage;
  our_mission?: ACFSubSection;
  our_vision?: ACFSubSection;
}

interface ACFAboutBanner {
  small_title?: string;
  title?: string;
  description?: string;
  card_grid_section?: ACFCardGridSection;
}

interface AboutUsBannerData {
  acf?: {
    about_banner?: ACFAboutBanner;
  };
}

interface AboutUsBannerProps {
  data?: AboutUsBannerData | null;
  isLoading?: boolean;
}

const AboutUsBanner: React.FC<AboutUsBannerProps> = ({ data, isLoading }) => {
  const sectionData = data?.acf?.about_banner;
  const imgCol = sectionData?.card_grid_section?.image_column;

  // ---------- SHADCN SKELETON LOADING ----------
  if (isLoading) {
    return (
      <section className="AboutUsBanner sec_padding relative bg-white">
        <div className="container">
          <div className="flex flex-col items-end justify-center gap-6 py-24">
            {/* Small Title + Main Title Skeletons */}
            <div className="w-12/12 space-y-5">
              <Skeleton className="h-5 w-32 mx-auto rounded-md" />
              <Skeleton className="h-7 mx-auto w-full rounded-md" />
              <Skeleton className="h-7 mx-auto w-9/12 rounded-md" />
            </div>

            {/* Description Skeletons */}
            <div className="w-7/12 mx-auto space-y-3">
              <Skeleton className="h-4 mx-auto w-full" />
              <Skeleton className="h-4 mx-auto w-11/12" />
              <Skeleton className="h-4 mx-auto w-9/12" />
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (!sectionData) return null;

  return (
    <section
      className="AboutUsBanner sec_padding relative bg-cover bg-center"
      style={{
        backgroundImage: imgCol?.url ? `url(${imgCol.url})` : "none",
      }}
    >
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-[rgba(0,0,0,0)] via-[rgba(0,0,0,0.05)] to-[rgba(0,0,0,0.3)]" />

      <div className="container">
        {/* Title + Description */}
        <div className="content-section flex flex-col z-10 relative text-center items-end justify-center text-white gap-4 xl:py-24">
          <div className="w-12/12">
            {sectionData.small_title && (
              <p className="text-[20px] mb-3">{sectionData.small_title}</p>
            )}
            {sectionData.title && (
              <h2
                className="section-title-h2 font-medium uppercase"
                dangerouslySetInnerHTML={{
                  __html: SanitizeHtml(sectionData.title),
                }}
              />
            )}
          </div>

          <div className="w-full md:w-8/12 mx-auto">
            {sectionData.description && (
              <div
                className="prose max-w-none"
                dangerouslySetInnerHTML={{
                  __html: SanitizeHtml(sectionData.description),
                }}
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUsBanner;
