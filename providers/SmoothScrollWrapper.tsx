"use client";

import { useEffect, useRef } from "react";
import Lenis from "lenis";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import gsap from "gsap";

gsap.registerPlugin(ScrollTrigger);

export default function SmoothScrollWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  const lenisRef = useRef<Lenis | null>(null);
  const animationFrame = useRef<number | null>(null);

  useEffect(() => {
    let isLenisInitialized = false;

    const initLenis = () => {
      if (isLenisInitialized) return;

      const lenis = new Lenis({ lerp: 0.1 });
      lenisRef.current = lenis;

      const raf = (time: number) => {
        lenis.raf(time);
        animationFrame.current = requestAnimationFrame(raf);
      };
      animationFrame.current = requestAnimationFrame(raf);

      lenis.on("scroll", ScrollTrigger.update);
      isLenisInitialized = true;
    };

    const destroyLenis = () => {
      if (!isLenisInitialized) return;
      lenisRef.current?.destroy();
      if (animationFrame.current) cancelAnimationFrame(animationFrame.current);
      lenisRef.current = null;
      isLenisInitialized = false;
    };

    // Initial check
    if (document.body.getAttribute("data-scroll-locked") !== "1") {
      initLenis();
    }

    // Observe changes to <body>'s attributes
    const observer = new MutationObserver(() => {
      const locked = document.body.getAttribute("data-scroll-locked") === "1";
      if (locked) {
        destroyLenis();
      } else {
        initLenis();
      }
    });

    observer.observe(document.body, {
      attributes: true,
      attributeFilter: ["data-scroll-locked"],
    });

    return () => {
      destroyLenis();
      observer.disconnect();
    };
  }, []);

  return <>{children}</>;
}
