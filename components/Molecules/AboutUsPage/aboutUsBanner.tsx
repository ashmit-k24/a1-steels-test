"use client";

import { IMAGE_URLS } from "@/constants/images.constants";
import Image from "next/image";
import Link from "next/link";
import React from "react";

/** -----------------------------------------------
 * Types for ACF Data
 * --------------------------------------------- */
interface ACFImage {
  url: string;
  title?: string;
  alt?: string;
}

interface ACFSubSection {
  title?: string;
  description?: string; // contains HTML string
}

interface ACFCardGridSection {
  image_column?: ACFImage;
  our_mission?: ACFSubSection;
  our_vision?: ACFSubSection;
}

interface ACFAboutBanner {
  title?: string;
  description?: string; // contains HTML string
  card_grid_section?: ACFCardGridSection;
}

interface AboutUsBannerData {
  acf?: {
    about_banner?: ACFAboutBanner;
  };
}

/** -----------------------------------------------
 * Component
 * --------------------------------------------- */
const AboutUsBanner: React.FC<{ data: AboutUsBannerData }> = ({ data }) => {
  const sectionData = data?.acf?.about_banner;
  const cardGrid = sectionData?.card_grid_section;
  const imgCol = cardGrid?.image_column;
  const mission = cardGrid?.our_mission;
  const vision = cardGrid?.our_vision;

  return (
    <section className="AboutUsBanner sec_padding">
      <div className="container">
        {/* Breadcrumb */}
        <div className="breadcrumb mb-6">
          <p>
            <Link
              href="/"
              className="hover:text-theme transition-all duration-300"
            >
              Home /
            </Link>{" "}
            About Us
          </p>
        </div>

        {/* Title + Description */}
        <div className="content-section flex flex-col gap-4 lg:flex-row lg:gap-16 mb-20">
          <div className="lg:w-5/12">
            <h2 className="section-title-h2 font-medium uppercase">
              {sectionData?.title || "About Us"}
            </h2>
          </div>
          <div className="lg:w-7/12">
            {sectionData?.description && (
              <div
                className="prose max-w-none"
                dangerouslySetInnerHTML={{ __html: sectionData.description }}
              />
            )}
          </div>
        </div>

        {/* Banner Grid: Image + Mission/Vision */}
        <div className="banner-grid flex flex-col gap-8 lg:flex-row">
          {/* Left: Image column */}
          {imgCol?.url && (
            <div className="lg:w-7/12">
              <Image
                src={imgCol.url}
                alt={imgCol.alt || imgCol.title || "about banner"}
                width={1200}
                height={554}
                className="h-[554px] rounded-[20px] w-full object-cover"
                priority
              />
            </div>
          )}

          {/* Right: Mission + Vision */}
          <div className="lg:w-5/12 flex flex-col gap-8">
            {/* Mission */}
            {(mission?.title || mission?.description) && (
              <div className="card h-full bg-[#DBDBDB] p-5 flex flex-col justify-end rounded-[20px] relative z-0">
                <div className="content ">
                  {mission.title && (
                    <h3 className="section-title-h3 font-bold mb-4">
                      {mission.title}
                    </h3>
                  )}
                  {mission.description && (
                    <p
                      dangerouslySetInnerHTML={{ __html: mission.description }}
                    />
                  )}
                </div>
                <div className="img-container absolute inset-0 right-0 -z-10 flex justify-end">
                  <Image
                    src={IMAGE_URLS.OUR_MISSION_ELEMENT}
                    width={222}
                    height={227}
                    alt="our mission element"
                    className="relative right-4"
                  />
                </div>
              </div>
            )}

            {/* Vision */}
            {(vision?.title || vision?.description) && (
              <div className="card h-full text-white bg-[#000000] p-5 flex flex-col justify-end rounded-[20px] relative z-0">
                <div className="content ">
                  {vision.title && (
                    <h3 className="section-title-h3 font-bold mb-4">
                      {vision.title}
                    </h3>
                  )}
                  {vision.description && (
                    <p
                      dangerouslySetInnerHTML={{ __html: vision.description }}
                    />
                  )}
                </div>

                <div className="img-container absolute inset-0 right-0 -z-10 flex justify-end">
                  <Image
                    src={IMAGE_URLS.OUR_VISION_ELEMENT}
                    width={222}
                    height={227}
                    alt="our mission element"
                    className="relative right-4"
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUsBanner;
