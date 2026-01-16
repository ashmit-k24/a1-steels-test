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
import ServicesAndProducts from "@/components/Molecules/ServicesAndProducts/ServicesAndProducts";

export default function Home() {
  const { data: HomeData, isLoading } = usePageBySlug("home");

  return (
    <Suspense fallback={<HeroSection data={undefined} />}>
      <HeroSection data={HomeData} />
      {!isLoading && (
        <>
          <CardProduct data={HomeData} />
          <CutBend data={HomeData} />
          <WeAreSteels data={HomeData} />
          <ServicesAndProducts data={HomeData} />
          <LaserCuttingServices data={HomeData} />
          <OurPartner data={HomeData} />
          <Opportunities data={HomeData} />
          <FaqSection data={HomeData} />
          <Blog />
        </>
      )}
    </Suspense>
  );
}
