import React from "react";

export default function Stage() {
  return (
    <section className="Stage sec_padding">
      <div className="container">
        <h2 className="uppercase section-title-h2">STAGES</h2>
        <p className="text-[20px] mt-4">
          After BBS approval, A1 Steels handles the entire cut & bend <br />{" "}
          process in-house, ensuring precision, speed, and top quality.
        </p>

        <div className="grid grid-cols-4 gap-10 mt-10">
          <div className="grid-item relative bg-[#C9FBED4D] rounded-[24px] px-[15px] pt-8 pb-5">
            <h3 className="text-[20px] mb-7 text-[#007956] uppercase font-medium">
              Job Development
            </h3>
            <p className="max-w-[230px]">
              Confirmation of BBS from client, A1 Steels will start working on
              the project.
            </p>
            <h4 className="absolute right-3 -top-4 text-[82px] text-[#007956]">
              1
            </h4>
          </div>
          <div className="grid-item relative bg-[#C9FBED4D] rounded-[24px] px-[15px] pt-8 pb-5">
            <h3 className="text-[20px] mb-7 text-[#007956] uppercase font-medium">
              Planning
            </h3>
            <p className="max-w-[230px]">
              Production IDs are put on steel bar bundles. The steel bars will
              then be delivered to production.
            </p>
            <h4 className="absolute right-3 -top-4 text-[82px] text-[#007956]">
              2
            </h4>
          </div>
          <div className="grid-item relative bg-[#C9FBED4D] rounded-[24px] px-[15px] pt-8 pb-5">
            <h3 className="text-[20px] mb-7 text-[#007956] uppercase font-medium">
              Production
            </h3>
            <p className="max-w-[230px]">
              Cut and bend production will begin at this stage. Full
              traceability of finished products can be achieved.
            </p>
            <h4 className="absolute right-3 -top-4 text-[82px] text-[#007956]">
              3
            </h4>
          </div>
          <div className="grid-item relative bg-[#C9FBED4D] rounded-[24px] px-[15px] pt-8 pb-5">
            <h3 className="text-[20px] mb-7 text-[#007956] uppercase font-medium">
              Material Delivery
            </h3>
            <p className="max-w-[230px]">
              Finished products are stored n our warehouse and will be delivered
              to construction site by our trucks.
            </p>
            <h4 className="absolute right-3 -top-4 text-[82px] text-[#007956]">
              4
            </h4>
          </div>
        </div>
      </div>
    </section>
  );
}
