declare global {
  namespace NodeJS {
    interface ProcessEnv {
      APP_ENV: string;
      V1_API_ENDPOINT: string;
      NEXT_PUBLIC_DIRECT_IMAGE_URL: string;
      BACKEND_V1_API_ENDPOINT: string;
    }
  }
}

export {};
