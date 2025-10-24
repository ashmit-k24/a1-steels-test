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
import { useRecentPosts } from "@/providers/recentPostsFetching";

export default function Home() {
  const { data: HomeData } = usePageBySlug("home");

  const RECENT_POSTS = 12;
  const { data: posts, isLoading } = useRecentPosts(RECENT_POSTS) as {
    data?: Post[];
    isLoading: boolean;
  };

  return (
    <>
      <HeroSection data={HomeData} isLoading={isLoading} />
      {!isLoading && (
        <>
          <CardProduct data={HomeData} />
          <CutBend data={HomeData} />
          <WeAreSteels data={HomeData} />
          <LaserCuttingServices data={HomeData} />
          <OurPartner data={HomeData} />
          <Opportunities data={HomeData} />
          <FaqSection data={HomeData} />
          <Blog />
          {/* <RecentPosts data={posts} isLoading={isLoading} /> */}
          <Footer />
        </>
      )}
    </>
  );
}
