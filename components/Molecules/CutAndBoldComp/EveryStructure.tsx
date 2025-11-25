import Image from "next/image";
import React from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export default function EveryStructure() {
  return (
    <section className="sec_padding EveryStructure">
      <div className="container">
        <h2 className="section-title-h2 mb-14 text-center">
          Build with A1 Steels <br />
          Engineered for Every Structure
        </h2>

        <Accordion type="single" collapsible className="w-full">
          <AccordionItem value="item-1">
            <AccordionTrigger className="text-[32px] flex justify-between">
              01 Structural Elements
            </AccordionTrigger>

            <AccordionContent>
              <div className="flex flex-col md:flex-row gap-10">
                <div className="md:w-1/2">
                  <p className="text-[16px]">
                    Built to withstand load, time, and weather — A1 Steels CAB
                    delivers precision and strength for the most demanding civil
                    structures.
                  </p>

                  <ul className="grid grid-cols-2 gap-3 w-7/12 mt-10">
                    <li>Footings</li>
                    <li>Columns</li>
                    <li>Beams</li>
                    <li>Slabs</li>
                    <li>Staircases</li>
                    <li>Projections</li>
                  </ul>
                </div>

                <div className="md:w-1/2">
                  <Image
                    src="https://webominds.xyz/a1steels/wp-content/uploads/2025/11/Structural-Elements.webp"
                    height={263}
                    width={675}
                    alt=""
                    className="h-[300px] w-full object-cover rounded-lg"
                  />
                </div>
              </div>
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-2">
            <AccordionTrigger className="text-[32px] flex justify-between">
              02 Infrastructure Bridges Prolects
            </AccordionTrigger>

            <AccordionContent>
              <div className="flex flex-col md:flex-row gap-10">
                <div className="md:w-1/2">
                  <p className="text-[16px]">
                    Built to withstand load, time, and weather — A1 Steels CAB
                    delivers precision and strength for the most demanding civil
                    structures.
                  </p>

                  <ul className="grid grid-cols-2 gap-3 w-7/12 mt-10">
                    <li>Footings</li>
                    <li>Columns</li>
                    <li>Beams</li>
                    <li>Slabs</li>
                    <li>Staircases</li>
                    <li>Projections</li>
                  </ul>
                </div>

                <div className="md:w-1/2">
                  <Image
                    src="https://webominds.xyz/a1steels/wp-content/uploads/2025/11/Structural-Elements.webp"
                    height={263}
                    width={675}
                    alt=""
                    className="h-[300px] w-full object-cover rounded-lg"
                  />
                </div>
              </div>
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-3">
            <AccordionTrigger className="text-[32px] flex justify-between">
              03 Commercial & Residential
            </AccordionTrigger>

            <AccordionContent>
              <div className="flex flex-col md:flex-row gap-10">
                <div className="md:w-1/2">
                  <p className="text-[16px]">
                    Built to withstand load, time, and weather — A1 Steels CAB
                    delivers precision and strength for the most demanding civil
                    structures.
                  </p>

                  <ul className="grid grid-cols-2 gap-3 w-7/12 mt-10">
                    <li>Footings</li>
                    <li>Columns</li>
                    <li>Beams</li>
                    <li>Slabs</li>
                    <li>Staircases</li>
                    <li>Projections</li>
                  </ul>
                </div>

                <div className="md:w-1/2">
                  <Image
                    src="https://webominds.xyz/a1steels/wp-content/uploads/2025/11/Structural-Elements.webp"
                    height={263}
                    width={675}
                    alt=""
                    className="h-[300px] w-full object-cover rounded-lg"
                  />
                </div>
              </div>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
    </section>
  );
}
