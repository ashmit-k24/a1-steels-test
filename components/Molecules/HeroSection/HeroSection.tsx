import ThemeButton from "@/components/Atoms/ThemeButton/ThemeButton";
import Image from "next/image";
import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { SanitizeHtml } from "@/utils/sanitizeHtml";
import { IMAGE_URLS } from "@/constants/images.constants";
import { Skeleton } from "@/components/ui/skeleton";

gsap.registerPlugin(ScrollTrigger);

interface HeroProps {
  data?: {
    acf?: {
      banner?: {
        heading?: string;
        description?: string;
        cta?: { title?: string; url?: string };
        background_image?: { url?: string; alt?: string; title?: string };
        forground_image?: { url?: string; alt?: string; title?: string };
      };
    };
  };
  isLoading?: boolean;
}

function HeroSkeleton() {
  return (
    <section
      className="relative h-screen flex justify-center text-center bg-white overflow-hidden"
      aria-busy="true"
      aria-live="polite"
    >
      <div className="container max-w-4xl relative top-[20%]">
        <div className="mx-auto">
          <Skeleton className="h-12 md:h-12 w-3/4 bg-gray-200 mx-auto mb-4 rounded-lg" />
          <Skeleton className="h-5 w-8/12 mx-auto bg-gray-200 mb-3 rounded" />
          <Skeleton className="h-5 w-8/12 mx-auto bg-gray-200 mb-3 rounded" />
          <Skeleton className="h-5 w-8/12 mx-auto bg-gray-200 mb-6 rounded" />
          <div className="flex justify-center">
            <Skeleton className="h-14 w-40 bg-gray-200 rounded-xl" />
          </div>
        </div>
      </div>
    </section>
  );
}

const HeroSection: React.FC<HeroProps> = ({ data, isLoading = false }) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const bgRef = useRef<HTMLDivElement | null>(null);
  const steelRef = useRef<HTMLDivElement | null>(null);
  const textRef = useRef<HTMLDivElement | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    if (data?.acf?.banner && !isLoaded) setIsLoaded(true);
  }, [data, isLoaded]);

  useGSAP(() => {
    if (!isLoaded || !data?.acf?.banner) return;
    const ctx = gsap.context(() => {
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
          },
        },
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [isLoaded, data?.acf?.banner]);

  // Guard: show skeleton if loading or missing banner
  if (isLoading || !data?.acf?.banner) {
    return <HeroSkeleton />;
  }

  const {
    heading = "",
    description = "",
    cta = { title: "", url: "" },
    background_image = { url: "", alt: "", title: "" },
    forground_image = { url: "", alt: "", title: "" },
  } = data.acf.banner;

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
          src={background_image.url || IMAGE_URLS.PLACEHOLDER}
          alt={background_image.alt || "hero background"}
          fill
          priority
          className="object-cover object-center"
        />
      </div>

      {/* Foreground steel layer */}
      <div
        ref={steelRef}
        className="absolute inset-0 w-full h-full -z-10 will-change-transform"
        aria-hidden
      >
        <Image
          src={forground_image.url || IMAGE_URLS.PLACEHOLDER}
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
