import { frontendAxios } from "@/config/axios";
import { useQuery } from "@tanstack/react-query";

export interface TotalBlogsResponse {
  total_posts: number;
  category_id?: string;
  category_name?: string;
}

export const fetchTotalBlogs = async (
  category: string = "0",
): Promise<TotalBlogsResponse> => {
  try {
    const { data } = await frontendAxios.get<TotalBlogsResponse>(
      `/total-posts/?category=${category}`,
    );

    if (!data) {
      throw new Error("Failed to fetch total blogs");
    }

    return data;
  } catch (error) {
    console.error("Failed to fetch total blogs", error);
    throw error;
  }
};

export const useTotalBlogs = (category: string = "0") => {
  return useQuery<TotalBlogsResponse>({
    queryKey: ["TotalBlogs", category],
    queryFn: () => fetchTotalBlogs(category),
    staleTime: 300000, // 5 minutes
    refetchOnWindowFocus: false,
  });
};
