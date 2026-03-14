"use client";

import React from "react";
import Image from "next/image";
import Marquee from "react-fast-marquee";
import { SanitizeHtml } from "@/utils/sanitizeHtml";
import { IMAGE_URLS } from "@/constants/images.constants";
import Link from "next/link";

type PartnerLogo = {
  image?: {
    url?: string;
    title?: string;
    alt?: string;
  };

  link?: {
    title: string;
    url: string;
    target: string;
  };
};

interface OurPartnerProps {
  data?: {
    acf?: {
      partner?: {
        heading?: string;
        logo_slider?: PartnerLogo[];
      };
    };
  };
}

const OurPartner: React.FC<OurPartnerProps> = ({ data }) => {
  const section = data?.acf?.partner;
  if (!section) return null;

  const { heading = "", logo_slider = [] } = section;
  const items = (logo_slider || []).filter(Boolean);

  if (!items.length) return null;

  return (
    <section className="OurPartner sec_padding !pt-0">
      <div className="container">
        <h2
          className="section-title-h2 uppercase text-center"
          dangerouslySetInnerHTML={{ __html: SanitizeHtml(heading) }}
        />

        <div className="w-full mt-12">
          <Marquee speed={60} pauseOnHover gradient autoFill>
            <div className="marqee-wrapper flex gap-5 md:gap-4 py-5">
              {items.map((item, idx) => {
                const src = item?.image?.url || IMAGE_URLS.PLACEHOLDER;
                const alt =
                  item?.image?.alt || item?.image?.title || "partner logo";

                return (
                  <Link
                    href={item?.link?.url || "#"}
                    target="_blank"
                    rel="noopener noreferrer"
                    key={`partner-logo-${idx}`}
                    className="item mx-2 group w-[220px] border transition flex justify-center items-center rounded-[16px] bg-white shadow-[0px_4px_15.2px_0px_#79C15C40] py-5"
                  >
                    <Image
                      src={src}
                      alt={alt}
                      width={162}
                      height={55}
                      className="w-full h-[55px] object-contain"
                    />
                  </Link>
                );
              })}
            </div>
          </Marquee>
        </div>
      </div>
    </section>
  );
};

export default OurPartner;
