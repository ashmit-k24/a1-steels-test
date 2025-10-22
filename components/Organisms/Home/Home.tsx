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
import { usePageBySlug } from "@/providers/slugDataFetching";
import RecentPosts from "@/components/Molecules/BlogListing/RecentPosts";

export default function Home() {
  const { data: HomeData } = usePageBySlug("home");

  return (
    <>
      <HeroSection data={HomeData} />
      <CardProduct data={HomeData} />
      <CutBend data={HomeData} />
      <WeAreSteels data={HomeData} />
      <LaserCuttingServices data={HomeData} />
      <OurPartner data={HomeData} />
      <Opportunities data={HomeData} />
      <FaqSection data={HomeData} />
      <Blog />
      <RecentPosts />
      <Footer />
    </>
  );
}
