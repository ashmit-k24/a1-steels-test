import { frontendAxios } from "@/config/axios";
import { useQuery } from "@tanstack/react-query";
import { AxiosInstance } from "axios";

export const fetchPosts = async (
  axiosInstance: AxiosInstance,
  page: number = 1,
  postsPerPage: number = 9,
  offset: number,
) => {
  try {
    const response = await axiosInstance.get(
      `/posts?per_page=${postsPerPage}&offset=${offset}`,
    );

    return response;
  } catch (error) {
    console.error("Failed to fetch posts", error);
    throw error;
  }
};

export const usePosts = (
  page: number,
  postsPerPage: number = 9,
  offset: number,
) => {
  return useQuery({
    queryKey: ["Posts", page, postsPerPage, offset],
    queryFn: () => fetchPosts(frontendAxios, page, postsPerPage, offset),
    staleTime: 300000,
    refetchOnWindowFocus: false,
  });
};
