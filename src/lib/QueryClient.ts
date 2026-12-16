import { QueryClient } from "@tanstack/react-query";

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      throwOnError: false,
      staleTime: 60 * 1000,
      refetchOnWindowFocus: false,
    },
    mutations: {
      onError: () => {
        if (process.env.NODE_ENV) {
          // console.log("Mutation Error:", error);
        }
      },
    },
  },
});
