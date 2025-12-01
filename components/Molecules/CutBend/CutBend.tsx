"use client";

import {
  ProductCard,
  ProductCardTitle,
} from "@/components/Atoms/ProductCard/ProductCards";
import ThemeButton from "@/components/Atoms/ThemeButton/ThemeButton";
import React from "react";
import Image from "next/image";
import { SanitizeHtml } from "@/utils/sanitizeHtml";
import { IMAGE_URLS } from "@/constants/images.constants";

type CutBendCard = {
  icon?: {
    url?: string;
    title?: string;
    alt?: string;
  };
  description?: string; // may contain <br>
};

type CutBendSection = {
  heading?: string;
  description?: string; // may contain <br>
  cta?: {
    title?: string;
    url?: string;
  };
  cards?: CutBendCard[];
  image?: {
    url?: string;
    title?: string;
    alt?: string;
  };
};

interface CutBendProps {
  data?: {
    acf?: {
      a1_steels_cut_bend?: CutBendSection;
    };
  };
}

const CutBend: React.FC<CutBendProps> = ({ data }) => {
  const section = data?.acf?.a1_steels_cut_bend;
  if (!section) return null;

  const {
    heading = "",
    description = "",
    cta = { title: "", url: "" },
    cards = [],
    image,
  } = section;

  return (
    <section className="CutBend sec_padding !pt-0">
      <div className="container">
        {/* Top area */}
        <div className="top-area text-center">
          <h2
            className="section-title-h2 uppercase"
            dangerouslySetInnerHTML={{ __html: SanitizeHtml(heading) }}
          />
          <p
            className="text-center max-w-[1000px] mx-auto mt-4"
            dangerouslySetInnerHTML={{ __html: SanitizeHtml(description) }}
          />
          {(cta?.title || cta?.url) && (
            <ThemeButton
              className="mt-5"
              variant="primary"
              href={cta?.url || "#"}
              size="lg"
            >
              {cta?.title || "Learn More"}
            </ThemeButton>
          )}
        </div>

        {/* Cards + Right image */}
        <div className="flex flex-col lg:flex-row gap-7 mt-16">
          {/* Left: Cards */}
          <div className="lg:w-7/12">
            <div className="grid grid-cols-2 gap-4">
              {(cards.length ? cards : new Array(4).fill(null))
                .slice(0, 4)
                .map((card, idx) => {
                  const iconUrl = card?.icon?.url || IMAGE_URLS.PLACEHOLDER;
                  const iconAlt =
                    card?.icon?.alt || card?.icon?.title || "feature icon";
                  const textHtml = card?.description || "";

                  return (
                    <ProductCard
                      key={`cut-bend-card-${idx}`}
                      className="bg-[#F0F0F0] rounded-3xl px-4 py-6 md:py-12 text-center"
                    >
                      <Image
                        src={iconUrl}
                        width={55}
                        height={55}
                        alt={iconAlt}
                        className="mx-auto w-[55px] h-[55px]"
                      />
                      <ProductCardTitle className="text-[14px] md:text-[20px] leading-[130%] font-normal mt-3">
                        <span
                          dangerouslySetInnerHTML={{
                            __html: SanitizeHtml(textHtml),
                          }}
                        />
                      </ProductCardTitle>
                    </ProductCard>
                  );
                })}
            </div>
          </div>

          {/* Right: Image */}
          <div className="lg:w-5/12">
            {image?.url ? (
              <Image
                src={image.url || IMAGE_URLS.PLACEHOLDER}
                width={618}
                height={445}
                alt={image.alt || image.title || "Cut & Bend visual"}
                className="mx-auto w-full h-full object-cover rounded-3xl"
              />
            ) : (
              <div className="mx-auto w-full h-full rounded-3xl bg-gray-200" />
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CutBend;
