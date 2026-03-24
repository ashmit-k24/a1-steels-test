import { frontendAxios } from "@/config/axios";
import { useQuery } from "@tanstack/react-query";
import { AxiosInstance } from "axios";

export interface BlogPostItem {
  id: number;
  slug: string;
  date?: string;
  featured_image_url?: string;
  title?: { rendered?: string };
  content?: { rendered?: string };
}

export interface PostsQueryData {
  data: BlogPostItem[];
  headers: {
    "x-wp-totalpages"?: string;
    "x-wp-total"?: string;
  };
}

export const fetchPosts = async (
  axiosInstance: AxiosInstance,
  page: number = 1,
  postsPerPage: number = 9,
  offset: number,
): Promise<PostsQueryData> => {
  try {
    const response = await axiosInstance.get(
      `/posts?per_page=${postsPerPage}&offset=${offset}`,
    );

    return {
      data: Array.isArray(response.data) ? response.data : [],
      headers: {
        "x-wp-totalpages":
          (response.headers?.["x-wp-totalpages"] as string | undefined) ??
          (response.headers?.["X-WP-TotalPages"] as string | undefined),
        "x-wp-total":
          (response.headers?.["x-wp-total"] as string | undefined) ??
          (response.headers?.["X-WP-Total"] as string | undefined),
      },
    };
  } catch (error) {
    console.error("Failed to fetch posts", error);
    throw error;
  }
};

export const usePosts = (
  page: number,
  postsPerPage: number = 9,
  offset: number,
  options?: {
    enabled?: boolean;
    initialData?: PostsQueryData;
  },
) => {
  return useQuery<PostsQueryData>({
    queryKey: ["Posts", page, postsPerPage, offset],
    queryFn: () => fetchPosts(frontendAxios, page, postsPerPage, offset),
    enabled: options?.enabled ?? true,
    initialData: options?.initialData,
    staleTime: 300000,
    refetchOnWindowFocus: false,
  });
};
