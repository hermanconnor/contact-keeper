import { queryOptions } from "@tanstack/react-query";
import { fetchCurrentUser } from "@/features/auth/auth.api";

export const accountKeys = {
  all: ["account"] as const,
  me: () => [...accountKeys.all, "me"] as const,
};

export const currentUserQueryOptions = () =>
  queryOptions({
    queryKey: accountKeys.me(),
    queryFn: () => fetchCurrentUser(),
    staleTime: 5 * 60 * 1000,
  });
