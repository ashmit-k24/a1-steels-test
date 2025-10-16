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
import React from "react";
import Footer from "../Footer/Footer";
import { usePathname } from "next/navigation";
import { usePageBySlug } from "@/providers/slugDataFetching";
import { usePosts } from "@/providers/test";

export default function Home() {
  const slug = usePathname().split("/").pop();

  const { data: HomeData, isLoading } = usePageBySlug("home");
  const { data: postData } = usePosts();
  console.log("HomeData:", HomeData);
  console.log("postData:", postData);

  return (
    <>
      <HeroSection />
      <CardProduct data={HomeData} />
      <CutBend />
      <WeAreSteels />
      <LaserCuttingServices />
      <OurPartner />
      <Opportunities />
      <FaqSection />
      <Blog />
      <Footer />
    </>
  );
}
