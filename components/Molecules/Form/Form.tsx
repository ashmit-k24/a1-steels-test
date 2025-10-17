import React from "react";
import EnquireForm from "./EnquireForm";

export default function Form() {
  return (
    <div className="FormSection">
      <div className="form-box p-6 bg-[#434649] rounded-3xl w-full">
        <h3 className="text-white uppercase text-center pb-4 text-[24px]">
          Send us request
        </h3>
        <div
          className="border 
         [border-image-source:linear-gradient(270deg,rgba(255,255,255,0)_0%,#ffffff_52.9%,rgba(255,255,255,0)_100%)]
         [border-image-slice:1]"
        ></div>

        <div className="mt-6">
          <EnquireForm />
        </div>
      </div>
    </div>
  );
}
