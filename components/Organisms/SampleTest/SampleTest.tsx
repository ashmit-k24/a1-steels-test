"use client";

import { usePosts } from "@/providers/test";
import React from "react";

const SampleTest = () => {
  const { data: postsData } = usePosts();

  console.log(postsData, "postsData");

  return (
    <>
      <div className="h-screen bg-pink-300 py-10">
        <h1>Check in console </h1>
      </div>
    </>
  );
};

export default SampleTest;
