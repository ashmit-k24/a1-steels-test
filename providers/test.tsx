import { useQuery } from "@tanstack/react-query";
import { frontendAxios } from "@/config/axios";

export const getPosts = async () => {
  const response = await frontendAxios.get("/posts", { withCredentials: true });
  return response.data;
};

export const useCookieDebug = () =>
  useQuery({
    queryKey: ["posts"],
    queryFn: getPosts,
    enabled: true, // runs immediately
  });
