import { useMutation } from "@tanstack/react-query";
import { frontendAxios } from "@/config/axios";

interface QuotationItem {
  title: string;
  specs?: Record<string, string | undefined>;
  brand?: string;
  quantity: number;
  totalWeight?: number | null;
}

interface QuotationRequestPayload {
  fullName: string;
  phone: string;
  zipCode: string;
  items: QuotationItem[];
}

interface QuotationRequestResponse {
  success: boolean;
  message: string;
  error?: string;
}

const submitQuotationRequest = async (
  payload: QuotationRequestPayload,
): Promise<QuotationRequestResponse> => {
  const res = await frontendAxios.post<QuotationRequestResponse>(
    "quotation-request",
    payload,
  );

  if (res.status !== 200 || !res.data.success) {
    throw new Error(res.data.error || "Failed to submit quotation request");
  }

  return res.data;
};

export const useQuotationRequest = () => {
  return useMutation({
    mutationFn: submitQuotationRequest,
  });
};
