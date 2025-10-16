"use client";

import ThemeButton from "@/components/Atoms/ThemeButton/ThemeButton";
import Image from "next/image";
import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { SanitizeHtml } from "@/utils/sanitizeHtml";

gsap.registerPlugin(ScrollTrigger);

interface HeroProps {
  data: {
    acf: {
      banner: {
        heading: string;
        description: string;
        cta: {
          title: string;
          url: string;
        };
        background_image: {
          url: string;
          alt: string;
          title: string;
        };
        forground_image: {
          url: string;
          alt: string;
          title: string;
        };
      };
    };
  };
}

const HeroSection: React.FC<HeroProps> = ({ data }) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const bgRef = useRef<HTMLDivElement | null>(null);
  const steelRef = useRef<HTMLDivElement | null>(null);
  const textRef = useRef<HTMLDivElement | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    if (data && !isLoaded) setIsLoaded(true);
  }, [data, isLoaded]);

  useGSAP(() => {
    if (!isLoaded || !data) return null;
    const ctx = gsap.context(() => {
      // Background: subtle move
      gsap.fromTo(
        bgRef.current,
        { yPercent: -10 },
        {
          yPercent: 60,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top-=50 top",
            end: "bottom 20%",
            scrub: true,
          },
        },
      );

      // Foreground steel element: moves faster upward
      gsap.fromTo(
        steelRef.current,
        { yPercent: 0 },
        {
          yPercent: 50,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top-=50 top",
            end: "bottom 20%",
            scrub: true,
            // markers:true
          },
        },
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [isLoaded]);

  const {
    heading = "",
    description = "",
    cta = { title: "", url: "" },
    background_image = { url: "", alt: "", title: "" },
    forground_image = { url: "", alt: "", title: "" },
  } = data?.acf?.banner ?? {};

  if (!data || !data.acf || !data?.acf?.banner) {
    return null;
  }

  return (
    <section
      ref={sectionRef}
      className="HeroSection relative min-h-[120vh] flex justify-center text-center overflow-hidden"
    >
      <div
        ref={textRef}
        className="container relative top-[80px] pointer-events-none will-change-transform"
      >
        <div className="content mx-auto pointer-events-auto">
          <h1
            className="section-title-h1 font-bold uppercase mb-4 text-white"
            dangerouslySetInnerHTML={{
              __html: SanitizeHtml(heading || ""),
            }}
          />

          <p
            className="text-lg text-white/90"
            dangerouslySetInnerHTML={{
              __html: SanitizeHtml(description || ""),
            }}
          />

          <ThemeButton className="mt-6" href={cta.url || ""} size="lg">
            {cta.title || ""}
          </ThemeButton>
        </div>
      </div>

      {/* Background layer */}
      <div
        ref={bgRef}
        className="absolute inset-0 w-full h-full -z-20 will-change-transform"
        aria-hidden
      >
        <Image
          src={
            background_image.url ||
            "https://webominds.xyz/a1steels/wp-content/uploads/2025/10/hero-section-bg.webp"
          }
          alt={background_image.alt || "hero background"}
          fill
          priority
          className="object-cover object-center"
        />
      </div>

      {/* Foreground steel layer (moves faster) */}
      <div
        ref={steelRef}
        className="absolute inset-0 w-full h-full -z-10 will-change-transform"
        aria-hidden
      >
        <Image
          src={
            forground_image.url ||
            "https://webominds.xyz/a1steels/wp-content/uploads/2025/10/hero-section-steel.webp"
          }
          alt={forground_image.alt || "hero steel foreground"}
          fill
          priority
          className="object-cover object-center"
        />
      </div>
    </section>
  );
};

export default HeroSection;
