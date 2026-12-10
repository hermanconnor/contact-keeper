import { useQuery } from "@tanstack/react-query";
import { currentUserQueryOptions } from "../account.queries";

export const useCurrentUser = () => {
  return useQuery(currentUserQueryOptions());
};
