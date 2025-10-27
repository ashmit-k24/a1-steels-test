import { frontendAxios } from "@/config/axios";
import { useQuery } from "@tanstack/react-query";
import { AxiosInstance } from "axios";

/** Represents a single WordPress blog post. */
export interface BlogPost {
  id: number;
  slug: string;
  title: { rendered: string };
  content: { rendered: string };
  excerpt?: { rendered: string };
  date: string;
  featured_image_url?: string;
  author_name?: string;
  categories?: number[];
  tags?: number[];
}

/**
 * Fetch a single blog post by its slug.
 * @param axiosInstance - An Axios instance to make the request.
 * @param slug - The blog slug to fetch.
 * @returns The blog detail data (first matching post).
 */
export const fetchBlogDetail = async (
  axiosInstance: AxiosInstance,
  slug: string,
): Promise<BlogPost> => {
  try {
    const response = await axiosInstance.get<BlogPost[]>(`/posts?slug=${slug}`);

    if (!response.data || response.data.length === 0) {
      throw new Error("No blog found");
    }

    // Return the first matching post
    return response.data[0];
  } catch (error) {
    console.error("Failed to fetch blog detail", error);
    throw error;
  }
};

/**
 * React Query hook for fetching a blog post by slug.
 * @param slug - The blog slug.
 */
export const useBlogDetail = (slug: string) => {
  return useQuery<BlogPost, Error>({
    queryKey: ["BlogDetail", slug],
    queryFn: () => fetchBlogDetail(frontendAxios, slug),
    enabled: !!slug, // Only runs when slug is defined
    staleTime: 300000, // Optional: 5 minutes cache
    refetchOnWindowFocus: false,
  });
};
