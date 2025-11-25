"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectTrigger,
  SelectContent,
  SelectItem,
  SelectValue,
} from "@/components/ui/select";

/* ---------------------------- EnquireForm Card ---------------------------- */

function EnquireFormCard({ className, ...props }: React.ComponentProps<"div">) {
  return <div className={cn("", className)} {...props} />;
}

function EnquireFormContent({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return <div className={cn("space-y-4 pb-7", className)} {...props} />;
}

function EnquireFormFooter({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return <div className={cn("flex flex-col", className)} {...props} />;
}

type EnquireFormInputProps = React.ComponentProps<typeof Input>;
const EnquireFormInput = React.forwardRef<
  HTMLInputElement,
  EnquireFormInputProps
>(({ className, ...props }, ref) => {
  return (
    <Input
      ref={ref}
      className={cn(
        "h-[45px] rounded-[5px] bg-[#f7f8f90d] border-[#D8D8D8] focus:shadow-[0px] shadow-[0px] text-[16px] font-normal",
        className,
      )}
      {...props}
    />
  );
});
EnquireFormInput.displayName = "EnquireFormInput";

export default function EnquireForm() {
  const [type, setType] = React.useState("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const data = {
      firstName: fd.get("firstName"),
      lastName: fd.get("lastName"),
      email: fd.get("email"),
      type,
      message: fd.get("message"),
    };
    console.log("Enquiry submitted:", data);
  };

  return (
    <EnquireFormCard>
      <form onSubmit={handleSubmit}>
        <EnquireFormContent>
          {/* First & Last Name */}
          <div className="space-y-2">
            <Label htmlFor="firstName" className="">
              First name
            </Label>
            <EnquireFormInput id="firstName" name="firstName" required />
          </div>

          <div className="space-y-2">
            <Label htmlFor="PhoneNumber" className="">
              Phone Number
            </Label>
            <EnquireFormInput id="PhoneNumber" name="Phone Number" required />
          </div>
          {/* Email */}
          <div className="space-y-2">
            <Label htmlFor="email" className="">
              Email
            </Label>
            <EnquireFormInput
              id="email"
              name="email"
              type="email"
              placeholder="you@example.com"
              required
            />
          </div>

          {/* Message */}
          <div className="space-y-2">
            <Label htmlFor="message" className="">
              Message
            </Label>
            <Textarea
              id="message"
              name="message"
              placeholder="How can we help?"
              className="min-h-[120px] rounded-[5px] bg-[#f7f8f90d] border-[#D8D8D8] focus:shadow-[0px] shadow-[0px] "
            />
          </div>
        </EnquireFormContent>

        <EnquireFormFooter>
          <Button
            type="submit"
            className="rounded-[48px] py-6 w-[160px] text-base font-medium bg-[#FEDC30] hover:bg-[#FEDC30] cursor-pointer text-black"
          >
            Submit Enquiry
          </Button>
        </EnquireFormFooter>
      </form>
    </EnquireFormCard>
  );
}
