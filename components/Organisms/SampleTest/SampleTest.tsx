"use client";

import { usePosts } from "@/providers/test";
import React from "react";

const SampleTest = () => {
  const { data: postsData } = usePosts();

  console.log(postsData, "postsData");

  return (
    <>
      <div className="h-screen bg-gray-400 py-10">
        <div className="container">
          <h1>Check in console</h1>
        </div>
      </div>
    </>
  );
};

export default SampleTest;
