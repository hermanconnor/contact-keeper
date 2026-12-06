import { keepPreviousData, queryOptions } from "@tanstack/react-query";
import type { ListContactsParams } from "./contact.schemas";
import { fetchContactCounts, fetchContacts } from "./contacts.api";

/** Hierarchical keys, so invalidating `all` refreshes every list and the counts at once. */
export const contactKeys = {
  all: ["contacts"] as const,
  lists: () => [...contactKeys.all, "list"] as const,
  list: (params: ListContactsParams) =>
    [...contactKeys.lists(), params] as const,
  counts: () => [...contactKeys.all, "counts"] as const,
};

export const contactListQueryOptions = (params: ListContactsParams) =>
  queryOptions({
    queryKey: contactKeys.list(params),
    // TanStack passes an AbortSignal that cancels the request if nobody needs it any more.
    queryFn: ({ signal }) => fetchContacts(params, signal),
    // Keep showing the previous page while the next one loads, instead of a blank state.
    placeholderData: keepPreviousData,
  });

export const contactCountsQueryOptions = () =>
  queryOptions({
    queryKey: contactKeys.counts(),
    queryFn: ({ signal }) => fetchContactCounts(signal),
  });
