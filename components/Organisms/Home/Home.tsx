"use client";

import Blog from "@/components/Molecules/Blog/Blog";
import FaqSection from "@/components/Molecules/FaqSection/FaqSection";
import CardProduct from "@/components/Molecules/CardProduct/CardProduct";
import CutBend from "@/components/Molecules/CutBend/CutBend";
import LaserCuttingServices from "@/components/Molecules/LaserCuttingServices/LaserCuttingServices";
import Opportunities from "@/components/Molecules/Opportunities/Opportunities";
import OurPartner from "@/components/Molecules/OurPartner/OurPartner";
import WeAreSteels from "@/components/Molecules/WeAreSteels/WeAreSteels";
import HeroSection from "@/components/Molecules/HeroSection/HeroSection";
import React, { Suspense } from "react";
import { usePageBySlug } from "@/providers/slugDataFetching";
import type { BlogPost } from "@/providers/recentPostsFetching";
import ServicesAndProducts from "@/components/Molecules/ServicesAndProducts/ServicesAndProducts";
import type { PageRecord } from "@/types/page";

export default function Home() {
  const { data: homePayload } = usePageBySlug("home");
  const homeData = (homePayload ?? null) as ReturnType<typeof JSON.parse>;

  return (
    <Suspense fallback={<HeroSection data={undefined} />}>
      <HeroSection data={homeData} />
      <CardProduct data={homeData} />
      <CutBend data={homeData} />
      <WeAreSteels data={homeData} />
      <ServicesAndProducts data={homeData} />
      <LaserCuttingServices data={homeData} />
      <OurPartner data={homeData} />
      <Opportunities data={homeData} />
      <FaqSection data={homeData} />
      <Blog />
    </Suspense>
  );
}
