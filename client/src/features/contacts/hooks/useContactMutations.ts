import { useMutation, useQueryClient } from "@tanstack/react-query";
import { contactKeys } from "../contacts.queries";
import type { ContactDraft } from "../contact.schemas";
import {
  createContactRequest,
  deleteContactRequest,
  updateContactRequest,
} from "../contacts.api";

export const useContactMutations = () => {
  const queryClient = useQueryClient();

  const refreshContacts = () =>
    queryClient.invalidateQueries({ queryKey: contactKeys.all });

  const create = useMutation({
    mutationFn: (draft: ContactDraft) => createContactRequest(draft),
    onSuccess: refreshContacts,
  });

  const update = useMutation({
    mutationFn: ({ id, draft }: { id: string; draft: ContactDraft }) =>
      updateContactRequest(id, draft),
    onSuccess: refreshContacts,
  });

  const remove = useMutation({
    mutationFn: (id: string) => deleteContactRequest(id),
    onSuccess: refreshContacts,
  });

  return { create, update, remove };
};
