"use client";

import ThemeButton from "@/components/Atoms/ThemeButton/ThemeButton";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { useVendorInquiry } from "@/providers/useVendorInquiry";
import { vendorSchema } from "@/validations/vendorSchema";
import { useFormik } from "formik";
import { Loader2, X } from "lucide-react";
import * as React from "react";
import { toast } from "sonner";

interface VendorModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const VendorModal: React.FC<VendorModalProps> = ({ open, onOpenChange }) => {
  const { mutate, isPending } = useVendorInquiry();

  const formik = useFormik({
    initialValues: {
      dealerName: "",
      mobile: "",
      city: "",
      gst: "",
    },
    validationSchema: vendorSchema,
    onSubmit: (values, { resetForm }) => {
      mutate(
        {
          dealerName: values.dealerName.trim(),
          mobile: values.mobile.trim(),
          city: values.city.trim(),
          gst: values.gst?.trim() || undefined,
        },
        {
          onSuccess: () => {
            toast.success(
              "Your dealer inquiry has been submitted successfully!",
            );
            resetForm();
            onOpenChange(false);
          },
          onError: (error) => {
            toast.error(
              error.message || "Failed to submit inquiry. Please try again.",
            );
          },
        },
      );
    },
  });

  const handleMobileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const cleaned = e.target.value.replace(/[^0-9]/g, "").slice(0, 10);
    formik.setFieldValue("mobile", cleaned);
  };

  const handleGstChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const cleaned = e.target.value
      .replace(/[^a-zA-Z0-9]/g, "")
      .slice(0, 15)
      .toUpperCase();
    formik.setFieldValue("gst", cleaned);
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(isOpen) => {
        if (!isPending) {
          if (!isOpen) formik.resetForm();
          onOpenChange(isOpen);
        }
      }}
    >
      <DialogContent className="max-w-xl bg-background text-foreground z-[9999]">
        {/* Close icon */}
        <DialogClose className="absolute right-4 top-4" disabled={isPending}>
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
        <form onSubmit={formik.handleSubmit} className="space-y-4 mt-4">
          <div>
            <label className="text-sm text-black font-medium mb-1 block">
              Dealers Name <span className="text-red-500">*</span>
            </label>
            <Input
              name="dealerName"
              placeholder="Enter dealers name here"
              value={formik.values.dealerName}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              disabled={isPending}
              className="text-black"
            />
            {formik.touched.dealerName && formik.errors.dealerName && (
              <p className="text-red-500 text-xs mt-1">
                {formik.errors.dealerName}
              </p>
            )}
          </div>

          <div>
            <label className="text-sm font-medium mb-1 text-black block">
              Mobile Number <span className="text-red-500">*</span>
            </label>
            <div className="flex gap-2">
              <Input
                value="+91"
                disabled
                className="w-16 disabled:opacity-100 text-black bg-gray-200 text-center"
              />
              <Input
                name="mobile"
                placeholder="Enter your mobile number"
                value={formik.values.mobile}
                onChange={handleMobileChange}
                onBlur={formik.handleBlur}
                disabled={isPending}
                inputMode="numeric"
                className="text-black"
              />
            </div>
            {formik.touched.mobile && formik.errors.mobile && (
              <p className="text-red-500 text-xs mt-1">
                {formik.errors.mobile}
              </p>
            )}
          </div>

          <div>
            <label className="text-sm font-medium mb-1 text-black block">
              City <span className="text-red-500">*</span>
            </label>
            <Input
              name="city"
              placeholder="Type your city here"
              value={formik.values.city}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              disabled={isPending}
              className="text-black"
            />
            {formik.touched.city && formik.errors.city && (
              <p className="text-red-500 text-xs mt-1">{formik.errors.city}</p>
            )}
          </div>

          <div>
            <label className="text-sm font-medium mb-1 text-black block">
              GST
            </label>
            <Input
              name="gst"
              placeholder="Enter your GST number"
              value={formik.values.gst}
              onChange={handleGstChange}
              onBlur={formik.handleBlur}
              disabled={isPending}
              className="text-black"
            />
            {formik.touched.gst && formik.errors.gst && (
              <p className="text-red-500 text-xs mt-1">{formik.errors.gst}</p>
            )}
          </div>

          {/* Footer */}
          <div className="flex justify-end pt-2">
            <ThemeButton type="submit" disabled={isPending}>
              {isPending ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Submitting...
                </>
              ) : (
                "Submit"
              )}
            </ThemeButton>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default VendorModal;
