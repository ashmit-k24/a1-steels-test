import { useMutation } from "@tanstack/react-query";
import { frontendAxios } from "@/config/axios";

interface VendorInquiryPayload {
  dealerName: string;
  mobile: string;
  city: string;
  gst?: string;
}

interface VendorInquiryResponse {
  success: boolean;
  message: string;
  error?: string;
}

const submitVendorInquiry = async (
  payload: VendorInquiryPayload,
): Promise<VendorInquiryResponse> => {
  const res = await frontendAxios.post<VendorInquiryResponse>(
    "vendor-inquiry",
    payload,
  );

  if (res.status !== 200 || !res.data.success) {
    throw new Error(res.data.error || "Failed to submit dealer inquiry");
  }

  return res.data;
};

export const useVendorInquiry = () => {
  return useMutation({
    mutationFn: submitVendorInquiry,
  });
};
