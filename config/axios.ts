import axios from "axios";

/**
 * Axios client that should be used by the front end of the application.
 * This instance will talk directly to the nextjs backend.
 */
export const frontendAxios = axios.create({
  baseURL: "/api/",
  timeout: 20000,
  validateStatus: () => true,
});
//
