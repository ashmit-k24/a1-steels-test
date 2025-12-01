"use client";

import Image from "next/image";
import React, { useEffect, useRef, useState } from "react";
import CountUp from "react-countup";
import { SanitizeHtml } from "@/utils/sanitizeHtml"; // if you have this util

type StatItem = {
  stats_numbers: string; // e.g. "8,500+"
  stats_title: string; // e.g. "Our Clients"
};

type RadarImage = {
  url?: string;
  title?: string;
  alt?: string;
};

interface OpportunitiesProps {
  data: {
    acf: {
      opportunities_on_your_radar: {
        small_heading?: string;
        heading?: string; // may contain <br>
        description?: string;
        stats?: StatItem[];
        image?: RadarImage;
      };
    };
  };
}

/** Parse "8,500+" -> { end: 8500, suffix: "+" } */
function parseCount(value: string | number): { end: number; suffix: string } {
  if (typeof value === "number") return { end: value, suffix: "" };

  const raw = value?.toString() ?? "";
  // Keep digits & commas for the numeric part
  const numberPart = raw.match(/[\d,]+/)?.[0] ?? "0";
  const end = Number(numberPart.replace(/,/g, "")) || 0;
  // Everything after the numeric part becomes suffix (commonly "+")
  const suffix = raw.replace(numberPart, "").trim();
  return { end, suffix };
}

const Opportunities: React.FC<OpportunitiesProps> = ({ data }) => {
  const content = data?.acf?.opportunities_on_your_radar;
  const {
    small_heading = "Opportunities on your radar",
    heading = "The best steel <br> opportunities on your <br> radar",
    description = "India’s steel flows through us. We keep a close watch on the market, so you never miss a great opportunity.",
    stats = [
      { stats_numbers: "8,500+", stats_title: "Our Clients" },
      { stats_numbers: "12+", stats_title: "Channel Partners" },
      { stats_numbers: "500+", stats_title: "Our Team" },
      { stats_numbers: "50+", stats_title: "Our Products" },
    ],
    image = {
      url: "https://webominds.xyz/a1steels/wp-content/uploads/2025/10/map.webp",
      title: "map",
      alt: "",
    },
  } = content || {};

  const sectionRef = useRef<HTMLElement | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.3 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="Opportunities sec_padding bg-black">
      <div className="container">
        <div className="flex gap-8 flex-col md:flex-row">
          {/* LEFT CONTENT */}
          <div className="md:w-1/2 w-full">
            {small_heading && (
              <p className="text-[24px] font-medium text-white uppercase">
                {small_heading}
              </p>
            )}

            {/* Heading supports inline HTML (e.g., <br>) */}
            <h2
              className="section-title-h2 uppercase text-white mt-7"
              dangerouslySetInnerHTML={{
                __html: SanitizeHtml ? SanitizeHtml(heading) : heading,
              }}
            />

            {description && (
              <p className="text-[20px] text-white mt-7">{description}</p>
            )}

            {/* STATS */}
            {!!stats?.length && (
              <div className="stats mt-20">
                <div className="grid grid-cols-2 gap-5">
                  {stats.map((s, i) => {
                    const { end, suffix } = parseCount(s.stats_numbers);
                    return (
                      <div
                        key={`${s.stats_title}-${i}`}
                        className={`stat-item ${i >= 2 ? "mt-10" : ""}`}
                      >
                        <h3 className="section-title-h2 text-white">
                          {inView ? (
                            <CountUp end={end} duration={2.5} separator="," />
                          ) : (
                            0
                          )}
                          {suffix}
                        </h3>
                        <p className="text-[16px] text-white">
                          {s.stats_title}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* RIGHT IMAGE */}
          <div className="md:w-1/2 w-full md:pl-10 mt-8 md:mt-0">
            {!!image?.url && (
              <Image
                src={image.url}
                alt={image.alt || image.title || "opportunities"}
                width={600}
                height={400}
                className="h-[300px] md:h-full w-full object-contain object-center"
                priority
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Opportunities;
