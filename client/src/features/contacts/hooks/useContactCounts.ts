import { useQuery } from "@tanstack/react-query";
import { contactCountsQueryOptions } from "../contacts.queries";
import type { ContactCounts } from "../contact.schemas";

/** Totals for the summary cards and filter tabs; `null` until they've loaded. */
export const useContactCounts = (): ContactCounts | null => {
  const { data } = useQuery(contactCountsQueryOptions());

  return data ?? null;
};
