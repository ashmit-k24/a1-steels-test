import { frontendAxios } from "@/config/axios";
import { useQuery } from "@tanstack/react-query";
import { AxiosInstance } from "axios";

export const fetchSlugInfo = async (
  axiosInstance: AxiosInstance,
  slug_name: string,
): Promise<any> => {
  try {
    // Passing slug_name as slug query parameter
    const response = await frontendAxios.get<any>("/pages", {
      params: { slug: slug_name },
    });

    // Throw an error if data is undefined
    if (response.data === undefined) {
      throw new Error("No data found");
    }

    return response.data;
  } catch (error) {
    console.error("Failed to fetch data", error);
    throw error;
  }
};

export const useSlugInfoBySlug = (slug_name: string) => {
  return useQuery<any, Error>({
    queryKey: ["SlugInfo", slug_name],
    queryFn: () => fetchSlugInfo(frontendAxios, slug_name),
    enabled: Boolean(slug_name),
  });
};
