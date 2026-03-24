import { frontendAxios } from "@/config/axios";
import { useQuery } from "@tanstack/react-query";
import { AxiosInstance } from "axios";

export interface BlogPost {
  id: number;
  date: string;
  slug: string;
  link: string;
  title: {
    rendered: string;
  };
  excerpt: {
    rendered: string;
  };
  content: {
    rendered: string;
  };
  categories: number[];
  featured_media?: number;
  featured_image_url?: string;
}

export const fetchRecentPosts = async (
  axiosInstance: AxiosInstance,
  limit: number = 6,
  categoryId?: number | null,
): Promise<BlogPost[]> => {
  try {
    const categoryFilter = categoryId ? `&categories=${categoryId}` : "";
    const response = await axiosInstance.get<BlogPost[]>(
      `/posts?per_page=${limit}${categoryFilter}`,
    );

    if (!response.data || response.data.length === 0) {
      throw new Error("No recent posts found");
    }

    return response.data;
  } catch (error) {
    console.error("Failed to fetch recent posts", error);
    throw error;
  }
};

export const useRecentPosts = (
  limit: number = 6,
  categoryId?: number | null,
  options?: {
    enabled?: boolean;
    initialData?: BlogPost[];
  },
) => {
  const isEnabled = options?.enabled ?? true;

  return useQuery<BlogPost[]>({
    queryKey: ["RecentPosts", limit, categoryId],
    queryFn: () => fetchRecentPosts(frontendAxios, limit, categoryId),
    enabled: isEnabled,
    initialData: options?.initialData,
    placeholderData: (previousData) => previousData,
    staleTime: 300000, // 5 minutes
    refetchOnWindowFocus: false,
  });
};
