"use client";

import { useCookieDebug } from "@/providers/test";
import React from "react";

const SampleTest = () => {
  const { data: CookieData } = useCookieDebug();

  console.log(CookieData, "CookieData");

  return <></>;
};

export default SampleTest;
