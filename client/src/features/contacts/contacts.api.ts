import { api } from "@/lib/api";
import type { ContactType } from "./contacts.constants";
import {
  contactResponseSchema,
  contactsListResponseSchema,
  type Contact,
  type ContactCounts,
  type ContactDraft,
  type ContactsPageData,
  type ListContactsParams,
} from "./contact.schemas";

/** Create: optional fields are simply left out when empty. */
function toCreatePayload({ name, email, phone, type }: ContactDraft) {
  const trimmedEmail = email.trim();
  const trimmedPhone = phone.trim();

  return {
    name: name.trim(),
    type,
    ...(trimmedEmail ? { email: trimmedEmail } : {}),
    ...(trimmedPhone ? { phone: trimmedPhone } : {}),
  };
}

/** Update: the API clears an optional field when it receives `null`. */
function toUpdatePayload({ name, email, phone, type }: ContactDraft) {
  return {
    name: name.trim(),
    type,
    email: email.trim() || null,
    phone: phone.trim() || null,
  };
}

export async function fetchContacts(
  params: ListContactsParams,
  signal?: AbortSignal,
): Promise<ContactsPageData> {
  // axios leaves out params that are `undefined`.
  const { data } = await api.get("/contacts", { params, signal });

  return contactsListResponseSchema.parse(data);
}

/**
 * Totals for the summary cards and filter tabs. The list endpoint only reports the total
 * for the current filter, so this asks for one-item pages and reads `pagination.total`.
 * A dedicated stats endpoint would replace these three requests with one.
 */
export async function fetchContactCounts(
  signal?: AbortSignal,
): Promise<ContactCounts> {
  const totalFor = async (type?: ContactType) => {
    const { pagination } = await fetchContacts(
      { page: 1, limit: 1, type, sort: "name" },
      signal,
    );

    return pagination.total;
  };

  const [all, personal, professional] = await Promise.all([
    totalFor(),
    totalFor("personal"),
    totalFor("professional"),
  ]);

  return { all, personal, professional };
}

export async function createContactRequest(
  input: ContactDraft,
): Promise<Contact> {
  const { data } = await api.post("/contacts", toCreatePayload(input));

  return contactResponseSchema.parse(data).contact;
}

export async function updateContactRequest(
  id: string,
  input: ContactDraft,
): Promise<Contact> {
  const { data } = await api.patch(
    `/contacts/${encodeURIComponent(id)}`,
    toUpdatePayload(input),
  );

  return contactResponseSchema.parse(data).contact;
}

export async function deleteContactRequest(id: string): Promise<void> {
  await api.delete(`/contacts/${encodeURIComponent(id)}`);
}
