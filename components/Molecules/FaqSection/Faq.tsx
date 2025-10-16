import React from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export default function Faq() {
  return (
    <section className="Faq">
      <Accordion type="single" collapsible>
        <AccordionItem
          value="item-1"
          className="bg-[#F0F0F0] py-3 px-10 rounded-2xl border-0 mb-5"
        >
          <AccordionTrigger className="decoration-0">
            <h3 className="text-[20px]">Why was A1 Steel created?</h3>
          </AccordionTrigger>
          <AccordionContent className="mt-5">
            <p className="text-black/80 text-[16px]">
              A1 Steel was created to provide high-quality steel products and
              services to various industries, ensuring durability and
              reliability for our customers.
            </p>
          </AccordionContent>
        </AccordionItem>
        <AccordionItem
          value="item-2"
          className="bg-[#F0F0F0] py-3 px-10 rounded-2xl border-0 mb-5"
        >
          <AccordionTrigger className="decoration-0">
            <h3 className="text-[20px]">Are there any additional fees?</h3>
          </AccordionTrigger>
          <AccordionContent className="mt-5">
            <p className="text-black/80 text-[16px]">
              A1 Steel was created to provide high-quality steel products and
              services to various industries, ensuring durability and
              reliability for our customers.
            </p>
          </AccordionContent>
        </AccordionItem>
        <AccordionItem
          value="item-3"
          className="bg-[#F0F0F0] py-3 px-10 rounded-2xl border-0 mb-5"
        >
          <AccordionTrigger className="decoration-0">
            <h3 className="text-[20px]">Will my data br kept confidential?</h3>
          </AccordionTrigger>
          <AccordionContent className="mt-5">
            <p className="text-black/80 text-[16px]">
              A1 Steel was created to provide high-quality steel products and
              services to various industries, ensuring durability and
              reliability for our customers.
            </p>
          </AccordionContent>
        </AccordionItem>
        <AccordionItem
          value="item-4"
          className="bg-[#F0F0F0] py-3 px-10 rounded-2xl border-0 mb-5"
        >
          <AccordionTrigger className="decoration-0">
            <h3 className="text-[20px]">Are there any additional fees?</h3>
          </AccordionTrigger>
          <AccordionContent className="mt-5">
            <p className="text-black/80 text-[16px]">
              A1 Steel was created to provide high-quality steel products and
              services to various industries, ensuring durability and
              reliability for our customers.
            </p>
          </AccordionContent>
        </AccordionItem>
        <AccordionItem
          value="item-5"
          className="bg-[#F0F0F0] py-3 px-10 rounded-2xl border-0 mb-5"
        >
          <AccordionTrigger className="decoration-0">
            <h3 className="text-[20px]">
              Will i have someone to guide me through the process?
            </h3>
          </AccordionTrigger>
          <AccordionContent className="mt-5">
            <p className="text-black/80 text-[16px]">
              A1 Steel was created to provide high-quality steel products and
              services to various industries, ensuring durability and
              reliability for our customers.
            </p>
          </AccordionContent>
        </AccordionItem>
        <AccordionItem
          value="item-6"
          className="bg-[#F0F0F0] py-3 px-10 rounded-2xl border-0 mb-5"
        >
          <AccordionTrigger className="decoration-0">
            <h3 className="text-[20px]">Do i need to register?</h3>
          </AccordionTrigger>
          <AccordionContent className="mt-5">
            <p className="text-black/80 text-[16px]">
              A1 Steel was created to provide high-quality steel products and
              services to various industries, ensuring durability and
              reliability for our customers.
            </p>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </section>
  );
}
