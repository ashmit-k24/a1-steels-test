"use client";

import { Dialog, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import GridIcon from "@/components/Atoms/SvgComponents/GridIcon";
import { ProductsMatrixModal } from "./ProductsMatrixModal";

const ProductsMatrixSection = () => {
  return (
    <>
      <div className="flex flex-col md:flex-row justify-between items-center border-b pb-4 border-black/10 mt-8">
        <div className="w-full md:w-7/12">
          <h2 className="section-title-h4 font-medium uppercase">
            Specifications
          </h2>
        </div>
        <div className="w-full md:w-auto mt-4">
          <Dialog>
            <DialogTrigger asChild>
              <Button className="border border-black cursor-pointer hover:border-theme hover:bg-white bg-white text-black">
                <GridIcon /> View Product Matrix
              </Button>
            </DialogTrigger>
            <ProductsMatrixModal />
          </Dialog>
        </div>
      </div>
    </>
  );
};

export default ProductsMatrixSection;
