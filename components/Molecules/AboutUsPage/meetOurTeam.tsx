"use client";

import React, { useRef, useEffect, useState, useMemo } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";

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
  const cards = useMemo(() => {
    return section?.stacking_cards || [];
  }, [section]);

  const wrapperRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  const CARD_BG_COLORS = [
    "bg-[#FFF2F2]", // firstCardGradient
    "bg-[#FFE8E8]", // secondCardGradient
    "bg-[#FED7D7]", // thirdCardGradient
    "bg-[#FFCACA]", // fourthCardGradient
  ];

  useEffect(() => {
    if (cards.length && !isLoaded) {
      setIsLoaded(true);
    }
  }, [cards, isLoaded]);

  useEffect(() => {
    if (!isLoaded || !cards.length) return;

    const ctx = gsap.context(() => {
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
              // markers: true,
            },
          },
        );
        gsap.set(firstCard, { zIndex: 1 });
      }

      // Stacked scroll timeline
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: wrapperRef.current,
          start: "top-=6% top",
          end: `+=${(cardsRef.current.length - 1) * 600}vh`,
          scrub: 2,
          pin: true,
          //   markers:true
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
    }, wrapperRef);

    return () => ctx.revert();
  }, [isLoaded, cards]);

  if (!section) return null;

  return (
    <section className="MeetOurTeam sec_padding ">
      <div className="container">
        {/* Top content */}
        <div className="wrapper" ref={wrapperRef}>
          <div className="top-content text-center max-w-[1085px] w-10/12 mx-auto mb-20">
            <h2 className="uppercase section-title-h2 mb-5">
              {section.heading}
            </h2>
            {section.description && (
              <div
                className="prose mx-auto max-w-none"
                dangerouslySetInnerHTML={{ __html: section.description }}
              />
            )}
          </div>

          {/* Stacking Cards with Scroll Animation */}
          <div className="relative h-[70vh] ">
            {cards.map((card, idx) => (
              <div
                key={idx}
                ref={(el) => {
                  cardsRef.current[idx] = el;
                }}
                className={`absolute inset-0 h-[396px] rounded-[20px] overflow-hidden shadow-md ${
                  CARD_BG_COLORS[idx % CARD_BG_COLORS.length]
                }`}
                style={{ zIndex: idx + 1 }}
              >
                <div className="flex h-full gap-28">
                  {/* Left: Text */}
                  <div className="w-7/12 flex items-center">
                    <div className="content p-12">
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
                  <div className="w-5/12 py-10 pr-10">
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
