"use client";
import React from "react";
import { usePageBySlug } from "@/providers/slugDataFetching";
import { usePathname } from "next/navigation";
import AboutUsBanner from "@/components/Molecules/AboutUsPage/aboutUsBanner";
import WhyChoose from "@/components/Molecules/CutAndBoldComp/WhyChoose";
import ProductSpecifications from "@/components/Molecules/CutAndBoldComp/ProductSpecifications";
import ProcessCoparision from "@/components/Molecules/CutAndBoldComp/ProcessCoparision";
import Stage from "@/components/Molecules/CutAndBoldComp/Stage";
import EveryStructure from "@/components/Molecules/CutAndBoldComp/EveryStructure";
import MachineGallery from "@/components/Molecules/CutAndBoldComp/MachineGallery";
import OrderingProcess from "@/components/Molecules/CutAndBoldComp/OrderingProcess";
import Faqs from "@/components/Molecules/CutAndBoldComp/Faq";

const CutAndBendBarsOrg = () => {
  const slug = usePathname().split("/").pop();
  const { data: pageData, isLoading } = usePageBySlug(slug);

  return (
    <>
      <AboutUsBanner data={pageData} isLoading={isLoading} />
      <WhyChoose data={pageData} />
      <ProductSpecifications data={pageData} />
      <ProcessCoparision data={pageData} />
      <Stage data={pageData} />
      <OrderingProcess data={pageData} />
      <EveryStructure data={pageData} />
      <MachineGallery data={pageData} />
      <Faqs data={pageData} />
    </>
  );
};

export default CutAndBendBarsOrg;
