"use client";

import ThemeButton from "@/components/Atoms/ThemeButton/ThemeButton";
import Image from "next/image";
import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const HeroSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const bgRef = useRef<HTMLDivElement | null>(null);
  const steelRef = useRef<HTMLDivElement | null>(null);
  const textRef = useRef<HTMLDivElement | null>(null);

  useGSAP(() => {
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
  }, []);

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
          <h1 className="section-title-h1 font-bold uppercase mb-4 text-white">
            Top-Quality <br /> Steel, Unbeatable Prices.
          </h1>
          <p className="text-lg text-white/90">
            We supply metal and steel to your door — cut to the exact sizes you{" "}
            <br />
            need, on the day you choose. But don’t just take our word for it.
          </p>
          <ThemeButton className="mt-6">View Product</ThemeButton>
        </div>
      </div>

      {/* Background layer */}
      <div
        ref={bgRef}
        className="absolute inset-0 w-full h-full -z-20 will-change-transform"
        aria-hidden
      >
        <Image
          src="https://webominds.xyz/a1steels/wp-content/uploads/2025/10/hero-section-bg-2.png"
          alt="hero background"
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
          src="https://webominds.xyz/a1steels/wp-content/uploads/2025/10/hero-section-element.webp"
          alt="steel overlay"
          fill
          priority
          className="object-cover object-center"
        />
      </div>
    </section>
  );
};

export default HeroSection;
