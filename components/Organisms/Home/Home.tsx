import Blog from "@/components/Molecules/Blog/Blog";
import FaqSection from "@/components/Molecules/FaqSection/FaqSection";
import CardProduct from "@/components/Molecules/CardProduct/CardProduct";
import CutBend from "@/components/Molecules/CutBend/CutBend";
import LaserCuttingServices from "@/components/Molecules/LaserCuttingServices/LaserCuttingServices";
import Opportunities from "@/components/Molecules/Opportunities/Opportunities";
import OurPartner from "@/components/Molecules/OurPartner/OurPartner";
import WeAreSteels from "@/components/Molecules/WeAreSteels/WeAreSteels";
import React from "react";
import Footer from "../Footer/Footer";

export default function Home() {
  return (
    <>
      <CardProduct />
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
