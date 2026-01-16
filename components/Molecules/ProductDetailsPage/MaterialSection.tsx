import React from "react";

const MaterialSection = () => {
  return (
    <div className="MaterialSection w-fit my-6">
      <h3 className="section-title-h4 font-medium">Material</h3>
      <div className="border flex justify-center mt-2 flex-col items-center border-black/10 rounded-2xl w-[60px] h-[60px]">
        <span className="text-3xl text-theme">M</span>
      </div>
      <p className="text-s mt-2 text-gray-600">Mild Steel</p>
    </div>
  );
};

export default MaterialSection;
