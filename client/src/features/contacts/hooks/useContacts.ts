import { useQuery } from "@tanstack/react-query";
import { contactListQueryOptions } from "../contacts.queries";
import type { ListContactsParams } from "../contact.schemas";

export const useContacts = (params: ListContactsParams) => {
  return useQuery(contactListQueryOptions(params));
};
