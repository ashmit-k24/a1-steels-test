"use client";

import { Button } from "@/components/ui/button";
import { DialogTrigger } from "@/components/ui/dialog";

const ProductsMatrixButton = () => {
  return (
    <DialogTrigger asChild>
      <Button variant="outline">View Full Products Matrix</Button>
    </DialogTrigger>
  );
};

export default ProductsMatrixButton;
