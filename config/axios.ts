import axios from "axios";
import type { InternalAxiosRequestConfig } from "axios";

const PROXY_BASE_PATH = "/api/";

function resolveServerOrigin(): string {
  const explicitSiteUrl =
    process.env.NEXT_PUBLIC_SITE_URL || process.env.SITE_URL || "";
  if (explicitSiteUrl) {
    return explicitSiteUrl.replace(/\/$/, "");
  }

  const vercelUrl = process.env.VERCEL_URL || "";
  if (vercelUrl) {
    return `https://${vercelUrl.replace(/\/$/, "")}`;
  }

  return "http://127.0.0.1:3000";
}

/**
 * Axios client that should be used by the front end of the application.
 * This instance will talk directly to the nextjs backend..
 */
export const frontendAxios = axios.create({
  baseURL: PROXY_BASE_PATH,
  timeout: 20000,
  validateStatus: () => true,
});

frontendAxios.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  if (typeof window === "undefined") {
    const baseURL = config.baseURL || PROXY_BASE_PATH;
    if (baseURL.startsWith("/")) {
      config.baseURL = `${resolveServerOrigin()}${baseURL}`;
    }
  }

  return config;
});
