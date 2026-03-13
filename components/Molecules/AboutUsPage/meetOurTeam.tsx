"use client";

import { SanitizeHtml } from "@/utils/sanitizeHtml";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import Image from "next/image";
import React, { useEffect, useMemo, useRef, useState } from "react";

gsap.registerPlugin(ScrollTrigger);

interface TeamCard {
  heading: string;
  description: string; // HTML
  image?: {
    url: string;
    alt?: string;
  } | null;
}

interface MeetOurTeamSection {
  heading: string;
  description: string; // HTML
  stacking_cards: TeamCard[];
}

interface MeetOurTeamProps {
  data: {
    acf?: {
      meet_our_team_section?: MeetOurTeamSection;
    };
  };
}

const MeetOurTeam: React.FC<MeetOurTeamProps> = ({ data }) => {
  const section = data?.acf?.meet_our_team_section;
  const cards = useMemo(() => section?.stacking_cards || [], [section]);

  const wrapperRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  const CARD_BG_COLORS = [
    "bg-[#faedee]",
    "bg-[#fcdcde]",
    "bg-[#fcccd0]",
    "bg-[#f7b2b8]",
  ];

  useEffect(() => {
    if (cards.length && !isLoaded) {
      setIsLoaded(true);
    }
  }, [cards, isLoaded]);

  useEffect(() => {
    if (!isLoaded || !cards.length) return;

    const mm = gsap.matchMedia();

    const ctx = gsap.context(() => {
      mm.add("(min-width: 1024px)", () => {
        // First card subtle entrance
        const firstCard = cardsRef.current[0];
        if (firstCard) {
          gsap.fromTo(
            firstCard,
            { y: 100, scale: 0.95 },
            {
              y: 0,
              scale: 1,
              ease: "power2.out",
              scrollTrigger: {
                trigger: firstCard,
                start: "top bottom",
                end: "top 20%",
                scrub: 2,
              },
            },
          );
          gsap.set(firstCard, { zIndex: 1 });
        }

        // Stacked scroll timeline (desktop only)
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: wrapperRef.current,
            start: "top-=6% top",
            end: `+=${(cardsRef.current.length - 1) * 600}vh`,
            scrub: 2,
            pin: true,
          },
        });

        cardsRef.current.forEach((card, index) => {
          if (!card || index === 0) return;

          gsap.set(card, {
            yPercent: 150,
            scale: 0.9,
            zIndex: index + 1,
          });

          tl.to(
            card,
            {
              yPercent: index * 2,
              scale: 1,
              duration: 1,
              ease: "power2.out",
            },
            index - 1,
          );
        });

        // Cleanup for this media query
        return () => {
          tl.scrollTrigger?.kill();
          tl.kill();
          ScrollTrigger.getAll().forEach((st) => st.kill());
        };
      });
    }, wrapperRef);

    return () => {
      ctx.revert();
      mm.revert();
    };
  }, [isLoaded, cards]);

  if (!section) return null;

  return (
    <section className="MeetOurTeam sec_padding">
      <div className="container">
        <div className="wrapper" ref={wrapperRef}>
          {/* Top content */}
          <div className="top-content text-center max-w-[1085px] md:w-10/12 mx-auto mb-10 xl:mb-20">
            <h2 className="uppercase section-title-h2 mb-5">
              {section.heading}
            </h2>
            {section.description && (
              <div
                className="prose mx-auto max-w-none"
                dangerouslySetInnerHTML={{
                  __html: SanitizeHtml(section.description),
                }}
              />
            )}
          </div>

          {/* Stacking Cards */}
          <div className="relative lg:h-[70vh] px-2 md:px-0 space-y-3 lg:space-y-0">
            {cards.map((card, idx) => (
              <div
                key={idx}
                ref={(el) => {
                  cardsRef.current[idx] = el;
                }}
                className={`${
                  // Static on mobile, stacked absolute on desktop
                  "lg:absolute lg:inset-0"
                } md:h-[396px] rounded-[20px] overflow-hidden shadow-md ${CARD_BG_COLORS[idx % CARD_BG_COLORS.length]}`}
                style={{ zIndex: idx + 1 }}
              >
                <div className="flex flex-col md:flex-row h-full xl:gap-28 ">
                  {/* Left: Text */}
                  <div className="w-full md:w-7/12 flex flex-col lg:flex-row items-center">
                    <div className="content px-5 py-8 lg:p-12">
                      <h3 className="section-title-h3 font-medium mb-4">
                        {card.heading}
                      </h3>
                      <div
                        className="prose max-w-none"
                        dangerouslySetInnerHTML={{ __html: card.description }}
                      />
                    </div>
                  </div>

                  {/* Right: Image */}
                  <div className="w-full md:w-5/12 py-10 pr-4 lg:pr-10 hidden md:block">
                    {card.image?.url && (
                      <Image
                        src={card.image.url}
                        alt={card.image.alt || "Team image"}
                        width={600}
                        height={400}
                        className="w-full h-full rounded-[20px] object-cover"
                      />
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default MeetOurTeam;
