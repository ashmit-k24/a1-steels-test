"use client";

import { SanitizeHtml } from "@/utils/sanitizeHtml";
import gsap from "gsap";
import Image from "next/image";
import React, { useEffect, useRef } from "react";

interface OrderingProcessCardImage {
  url: string;
  title?: string;
  alt?: string;
}

interface OrderingProcessCard {
  image: OrderingProcessCardImage;
  heading: string;
  description: string;
}

interface OrderingProcessACF {
  heading?: string;
  description?: string;
  card?: OrderingProcessCard[];
}

interface ACFFields {
  ordering_process?: OrderingProcessACF;
  [key: string]: unknown; // other ACF fields
}

interface OrderingProcessProps {
  data: {
    acf: ACFFields;
  };
}

const OrderingProcess: React.FC<OrderingProcessProps> = ({ data }) => {
  const orderingProcess = data?.acf?.ordering_process;
  const cards = orderingProcess?.card ?? [];

  const imageRefs = useRef<(HTMLDivElement | null)[]>([]);

  // Always call hooks before any return
  useEffect(() => {
    if (!cards.length) return;

    // Preload images to avoid white flash
    if (typeof window !== "undefined") {
      cards.forEach((card) => {
        const img = new window.Image();
        img.src = card.image.url;
      });
    }

    imageRefs.current.forEach((el, index) => {
      if (!el) return;
      gsap.set(el, {
        clipPath: index === 0 ? "inset(0% 0% 0% 0%)" : "inset(0% 100% 0% 0%)",
        autoAlpha: index === 0 ? 1 : 0,
        scale: 1,
      });
    });
  }, [cards]);

  const handleHover = (index: number) => {
    imageRefs.current.forEach((el, i) => {
      if (!el) return;

      if (i === index) {
        gsap.to(el, {
          clipPath: "inset(0% 0% 0% 0%)",
          autoAlpha: 1,
          scale: 1,
          duration: 1.1,
          ease: "power4.out",
        });
      } else {
        gsap.to(el, {
          clipPath: "inset(0% 100% 0% 0%)",
          autoAlpha: 0,
          scale: 1,
          duration: 1.1,
          ease: "power4.inOut",
        });
      }
    });
  };

  // ✅ Now the conditional return is AFTER hooks
  if (!orderingProcess || cards.length === 0) {
    return null;
  }

  const heading = orderingProcess.heading || "Ordering process";
  const description =
    orderingProcess.description || "A1 Steels cut & Bend ordering Process";

  return (
    <section className="sec_padding OrderingProcess bg-[#F7F7F7]">
      <div className="container">
        <h2 className="section-title-h2 uppercase">{heading}</h2>
        <p
          className="mt-4 md:text-[18px]"
          dangerouslySetInnerHTML={{ __html: SanitizeHtml(description) }}
        />

        <div className="flex mt-6 lg:mt-14 gap-[100px] flex-col lg:flex-row">
          {/* IMAGE SIDE */}
          <div className="f-image relative my-auto max-w-[411px] w-[411px] h-[600px] rounded-[24px] shadow-[20px_20px_0px_#e5383b] overflow-hidden bg-theme hidden md:block">
            {cards.map((card, index) => (
              <div
                key={`${card.heading}-${index}`}
                ref={(el) => {
                  imageRefs.current[index] = el;
                }}
                className="absolute inset-0 rounded-[24px] will-change-[clip-path,opacity,transform] [backface-visibility:hidden] [transform:translateZ(0)]"
              >
                <Image
                  src={card.image.url}
                  alt={card.image.alt || card.image.title || card.heading}
                  width={411}
                  height={670}
                  className="h-full w-full object-cover rounded-[24px]"
                />
              </div>
            ))}
          </div>

          {/* TABS SIDE */}
          <div className="features_1 px-0 lg:px-10 w-full lg:w-7/12">
            {cards.map((card, index) => (
              <div
                key={`${card.heading}-tab-${index}`}
                className="hover-tab py-5 border-b cursor-pointer group"
                onMouseEnter={() => handleHover(index)}
              >
                <h3 className="text-[22px] md:text-[24px] font-medium group-hover:text-theme transition-colors">
                  {card.heading}
                </h3>
                <p className="text-[14px] md:text-[16px] text-[#555] group-hover:text-[#222] transition-colors">
                  {card.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default OrderingProcess;
