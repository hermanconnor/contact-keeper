import { QueryClient } from "@tanstack/react-query";
import { isAxiosError } from "axios";

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // Data counts as fresh for 30s: no refetch when a component remounts inside the window.
      staleTime: 30_000,
      // Don't retry requests the server has already rejected (400, 403, 404...): the answer
      // won't change. Retry network failures and 5xx a couple of times.
      retry: (failureCount, error) => {
        if (
          isAxiosError(error) &&
          error.response &&
          error.response.status < 500
        ) {
          return false;
        }

        return failureCount < 2;
      },
    },
  },
});
