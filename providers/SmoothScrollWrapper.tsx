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
  const rafIdRef = useRef<number | null>(null);

  useEffect(() => {
    let initialized = false;

    const initLenis = () => {
      if (initialized) return;

      const lenis = new Lenis({
        lerp: 0.1,

        /**
         * 🔑 KEY FIX
         * Ignore wheel/touch events inside overflow containers
         */
        prevent: (node) => !!node.closest("[data-lenis-prevent]"),
      });

      lenisRef.current = lenis;

      const raf = (time: number) => {
        lenis.raf(time);
        rafIdRef.current = requestAnimationFrame(raf);
      };

      rafIdRef.current = requestAnimationFrame(raf);

      lenis.on("scroll", ScrollTrigger.update);

      initialized = true;
    };

    const destroyLenis = () => {
      if (!initialized) return;

      lenisRef.current?.destroy();

      if (rafIdRef.current !== null) {
        cancelAnimationFrame(rafIdRef.current);
        rafIdRef.current = null;
      }

      lenisRef.current = null;
      initialized = false;
    };

    // Initial state
    if (document.body.getAttribute("data-scroll-locked") !== "1") {
      initLenis();
    }

    // Observe scroll lock changes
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
