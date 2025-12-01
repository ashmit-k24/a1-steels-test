"use client";

import React from "react";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import CheckboxInput from "@/components/Atoms/InputFields/CheckboxInput";
import Image from "next/image";
import { IMAGE_URLS } from "@/constants/images.constants";

type Filters = { brand: string[]; grade: string[]; thickness: string[] };

export default function FilterProducts({
  value,
  onChange,
}: {
  value: Filters;
  onChange: (next: Filters) => void;
}) {
  const toggle = (key: keyof Filters, val: string) => {
    const set = new Set(value[key]);

    if (set.has(val)) {
      set.delete(val);
    } else {
      set.add(val);
    }

    onChange({ ...value, [key]: Array.from(set) });
  };

  return (
    <div>
      <Accordion
        type="multiple"
        defaultValue={["thickness"]}
        className="w-full rounded-[24px] overflow-hidden"
      >
        <div className="flex bg-[#E6E9EB] ">
          <h3 className="uppercase section-title-h4 font-medium py-4 px-5 w-full ">
            Filter
          </h3>
          <Image
            src={IMAGE_URLS.FILTER_ICON}
            width={24}
            height={16}
            alt="filter icon"
            className="relative mr-5"
          />
        </div>

        {/* Thickness */}
        <div className="wrapper bg-[#F5F5F5]">
          <AccordionItem value="thickness" className="border-black/15 px-5">
            <AccordionTrigger className="section-title-h5 font-medium py-5">
              <span>Thickness</span>
            </AccordionTrigger>
            <AccordionContent>
              <div className="space-y-2 pt-1">
                {["2", "1.6", "0.55", "4", "5", "6", "8", "0.15"].map((t) => (
                  <CheckboxInput
                    key={t}
                    label={t}
                    checked={value.thickness.includes(t)}
                    onChange={() => toggle("thickness", t)}
                  />
                ))}
              </div>
            </AccordionContent>
          </AccordionItem>

          {/* Brand */}
          <AccordionItem value="brand" className="border-black/15 px-5">
            <AccordionTrigger className="section-title-h5 font-medium py-5">
              <span>Brand</span>
            </AccordionTrigger>
            <AccordionContent>
              <div className="space-y-2 pt-1">
                {["rinl", "sail", "jspl", "noble"].map((b) => (
                  <CheckboxInput
                    key={b}
                    label={b}
                    checked={value.brand.includes(b)}
                    onChange={() => toggle("brand", b)}
                  />
                ))}
              </div>
            </AccordionContent>
          </AccordionItem>

          {/* Grade */}
          <AccordionItem value="grade" className="border-black/15 px-5">
            <AccordionTrigger className="section-title-h5 font-medium py-5">
              <span>Grade</span>
            </AccordionTrigger>
            <AccordionContent>
              <div className="space-y-2 pt-1">
                {["E250 BR"].map((g) => (
                  <CheckboxInput
                    key={g}
                    label={g}
                    checked={value.grade.includes(g)}
                    onChange={() => toggle("grade", g)}
                  />
                ))}
              </div>
            </AccordionContent>
          </AccordionItem>
        </div>
      </Accordion>
    </div>
  );
}
