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

// function EnquireFormHeader({
//   className,
//   ...props
// }: React.ComponentProps<"div">) {
//   return <div className={cn("text-center", className)} {...props} />;
// }

// function EnquireFormTitle({
//   className,
//   ...props
// }: React.ComponentProps<"div">) {
//   return (
//     <div className={cn("text-[24px] font-medium", className)} {...props} />
//   );
// }

// function EnquireFormDescription({
//   className,
//   ...props
// }: React.ComponentProps<"div">) {
//   return (
//     <div
//       className={cn(
//         "text-white text-[36px] my-11 w-11/12 mx-auto leading-[1.2] capitalize",
//         className,
//       )}
//       {...props}
//     />
//   );
// }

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
        "text-white placeholder:text-white/80 h-[45px] rounded-[5px] bg-[#f7f8f90d] border-[#fff] text-[16px] font-normal",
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
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="firstName" className="text-white/90">
                First name
              </Label>
              <EnquireFormInput
                id="firstName"
                name="firstName"
                placeholder="John"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="lastName" className="text-white/90">
                Last name
              </Label>
              <EnquireFormInput
                id="lastName"
                name="lastName"
                placeholder="Doe"
                required
              />
            </div>
          </div>

          {/* Email */}
          <div className="space-y-2">
            <Label htmlFor="email" className="text-white/90">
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

          {/* Select Type */}
          <div className="space-y-2">
            <Label className="text-white/90">Type</Label>
            <Select value={type} onValueChange={setType}>
              <SelectTrigger className="w-full h-[45px] rounded-[5px] bg-[#f7f8f90d] border-[#fff] text-[16px] font-normal text-white">
                <SelectValue
                  className="placeholder:text-white/80 text-white"
                  placeholder="Select Subject"
                />
              </SelectTrigger>
              <SelectContent className="">
                <SelectItem value="general">General Enquiry</SelectItem>
                <SelectItem value="sales">Sales</SelectItem>
                <SelectItem value="support">Support</SelectItem>
                <SelectItem value="partnership">Partnership</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Message */}
          <div className="space-y-2">
            <Label htmlFor="message" className="text-white/90">
              Message
            </Label>
            <Textarea
              id="message"
              name="message"
              placeholder="How can we help?"
              className="min-h-[120px] rounded-[5px] bg-[#f7f8f90d] border-[#fff] text-white placeholder:text-white/80"
            />
          </div>
        </EnquireFormContent>

        <EnquireFormFooter>
          <Button
            type="submit"
            className="rounded-[48px] py-6 ml-auto w-[160px] text-base font-medium bg-theme"
          >
            Submit Enquiry
          </Button>
        </EnquireFormFooter>
      </form>
    </EnquireFormCard>
  );
}
