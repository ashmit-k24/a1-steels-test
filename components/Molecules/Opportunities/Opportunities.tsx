"use client";

import Image from "next/image";
import React, { useEffect, useRef, useState } from "react";
import CountUp from "react-countup";

export default function Opportunities() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [inView, setInView] = useState(false);

  // Observe section visibility
  useEffect(() => {
    const element = sectionRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry.isIntersecting) {
          setInView(true);
          observer.unobserve(element); // trigger only once
        }
      },
      { threshold: 0.3 }, // 30% visible
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="Opportunities sec_padding bg-black">
      <div className="container">
        <div className="flex gap-8 flex-col md:flex-row">
          {/* LEFT CONTENT */}
          <div className="md:w-1/2 w-full">
            <p className="text-[24px] font-medium text-white uppercase">
              The largest steel network in India
            </p>
            <h2 className="section-title-h2 uppercase text-white mt-7">
              The best steel <br /> opportunities on your <br /> radar
            </h2>
            <p className="text-[20px] text-white mt-7">
              India’s steel flows through us. We keep a close watch on the
              market, so you never miss a great opportunity.
            </p>

            {/* STATS SECTION */}
            <div className="stats mt-20">
              <div className="grid grid-cols-2 gap-5">
                {[
                  { end: 8500, label: "Our Clients" },
                  { end: 12, label: "Channel Partners" },
                  { end: 500, label: "Our Team" },
                  { end: 50, label: "Our Products" },
                ].map((stat, i) => (
                  <div key={i} className={`stat-item ${i >= 2 ? "mt-10" : ""}`}>
                    <h3 className="section-title-h2 text-white">
                      {inView ? (
                        <CountUp end={stat.end} duration={2.5} separator="," />
                      ) : (
                        0
                      )}
                      +
                    </h3>
                    <p className="text-[16px] text-white">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT IMAGE */}
          <div className="md:w-1/2 w-full md:pl-10 mt-8 md:mt-0">
            <Image
              src="https://webominds.xyz/a1steels/wp-content/uploads/2025/10/map.webp"
              alt="opportunities"
              width={600}
              height={400}
              className="h-full w-full object-contain object-center"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
