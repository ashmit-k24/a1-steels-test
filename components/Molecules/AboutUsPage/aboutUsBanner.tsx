"use client";

import React from "react";

interface ACFImage {
  url: string;
  title?: string;
  alt?: string;
}

interface ACFSubSection {
  small_title?: string;
  title?: string;
  description?: string; // contains HTML string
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

const AboutUsBanner: React.FC<{ data: AboutUsBannerData }> = ({ data }) => {
  const sectionData = data?.acf?.about_banner;
  const cardGrid = sectionData?.card_grid_section;
  const imgCol = cardGrid?.image_column;

  return (
    <section
      className="AboutUsBanner sec_padding relative bg-cover bg-center"
      style={{
        backgroundImage: imgCol?.url ? `url(${imgCol.url})` : "none",
      }}
    >
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-[rgba(0,0,0,0)] via-[rgba(0,0,0,0.05)] to-[rgba(0,0,0,0.3)]"></div>

      <div className="container">
        {/* Title + Description */}
        <div className="content-section flex flex-col z-10 relative text-center items-end justify-center text-white gap-4 pt-24">
          <div className="w-12/12 ">
            <p className="text-[20px] mb-3">{sectionData?.small_title}</p>
            {sectionData?.title && (
              <h2
                className="section-title-h2 font-medium uppercase"
                dangerouslySetInnerHTML={{ __html: sectionData.title }}
              />
            )}
          </div>
          <div className="w-8/12 mx-auto">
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
          {/* <div className="lg:w-5/12 flex flex-col gap-8">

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
          </div> */}
        </div>
      </div>
    </section>
  );
};

export default AboutUsBanner;
