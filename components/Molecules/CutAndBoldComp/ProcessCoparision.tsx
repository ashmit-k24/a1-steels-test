import { Check, X } from "lucide-react";
import React from "react";

const ProcessCoparision = () => {
  return (
    <section className="ProcessCoparision sec_padding bg-[#F7F7F7]">
      <div className="container">
        <h2 className="section-title-h2 text-center">Process comparison</h2>
        <div className="flex gap-2 mt-14">
          <div className="flex-item w-6/12">
            <div className="table-header bg-[#E3E3E3] h-[143px] flex items-center justify-center text-center">
              <h6 className="text-[28px] leading-[130%]">Stages</h6>
            </div>
          </div>
          <div className="flex-item w-3/12 ">
            <div className="table-header bg-[#007956] h-[143px] border-b border-[#C0C0C0] flex items-center justify-center text-center">
              <h6 className="text-[24px] leading-[130%] text-white">
                Conventional <br /> Bar Bending
              </h6>
            </div>
          </div>
          <div className="flex-item w-3/12">
            <div className="table-header bg-white h-[143px] flex items-center justify-center text-center">
              <h6 className="text-[24px] leading-[130%]">
                CA1 Steel <br /> Cut & Bend
              </h6>
            </div>
          </div>
        </div>
        <div className="table-body">
          <div className="flex gap-2 border-b border-[#C0C0C0]">
            <div className="flex-item  py-3 px-4 w-6/12">
              <p className="">Structural Drawing</p>
            </div>
            <div className="flex-item py-3 bg-[#007956]  w-3/12">
              <Check strokeWidth={1.5} className="mx-auto text-white" />
            </div>
            <div className="flex-item py-3   w-3/12">
              <X strokeWidth={1.5} className="mx-auto text-[#E5383B]" />
            </div>
          </div>
          <div className="flex gap-2 border-b border-[#C0C0C0]">
            <div className="flex-item  py-3 px-4 w-6/12">
              <p className="">Generate BBS-Detailing Engineer</p>
            </div>
            <div className="flex-item py-3 bg-[#007956]  w-3/12">
              <Check strokeWidth={1.5} className="mx-auto text-white" />
            </div>
            <div className="flex-item py-3   w-3/12">
              <Check strokeWidth={1.5} className="mx-auto text-[#007956]" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProcessCoparision;
