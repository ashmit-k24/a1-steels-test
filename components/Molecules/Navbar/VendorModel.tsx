"use client";

import * as React from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogClose,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { X } from "lucide-react";
import ThemeButton from "@/components/Atoms/ThemeButton/ThemeButton";

interface VendorModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const VendorModal: React.FC<VendorModalProps> = ({ open, onOpenChange }) => {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-xl bg-background text-foreground z-[9999]">
        {/* Close icon */}
        <DialogClose className="absolute right-4 top-4">
          <X className="h-4 w-4 text-black opacity-100 cursor-pointer" />
        </DialogClose>

        <DialogHeader>
          <DialogTitle className="text-lg text-theme font-semibold">
            Become a Dealer
          </DialogTitle>
        </DialogHeader>

        {/* Info Box */}
        <div className="rounded-md bg-muted p-4 text-sm">
          <p className="font-medium mb-1 text-black">Amplify Your Business</p>
          <p className="text-muted-foreground">
            Join our network of successful dealers and unlock a world of
            opportunities.
          </p>
        </div>

        {/* Form */}
        <div className="space-y-4 mt-4">
          <div>
            <label className="text-sm text-black font-medium mb-1 block">
              Dealers Name
            </label>
            <Input
              placeholder="Enter dealers name here"
              className="text-black"
            />
          </div>

          <div>
            <label className="text-sm font-medium mb-1 text-black block">
              Mobile Number
            </label>
            <div className="flex gap-2">
              <Input
                value="+91"
                disabled
                className="w-16 disabled:opacity-100 text-black bg-gray-200 text-center"
              />
              <Input
                placeholder="Enter your mobile number"
                className="text-black"
              />
            </div>
          </div>

          <div>
            <label className="text-sm font-medium mb-1 text-black block">
              City
            </label>
            <Input placeholder="Type of city here" className="text-black" />
          </div>

          <div>
            <label className="text-sm font-medium mb-1 text-black block">
              GST
            </label>
            <Input placeholder="Enter your GST number" className="text-black" />
          </div>
        </div>

        {/* Footer */}
        <div className="flex justify-end mt-6">
          <ThemeButton type="submit">Submit</ThemeButton>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default VendorModal;
