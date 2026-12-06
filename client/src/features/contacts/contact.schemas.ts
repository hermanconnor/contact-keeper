import { z } from "zod";
import { getInitials } from "@/lib/utils";
import {
  CONTACT_TYPES,
  getContactTone,
  type ContactType,
} from "./contacts.constants";

const optionalText = z
  .string()
  .nullish()
  .transform((value) => value ?? "");

/**
 * What the API sends (Mongo's `_id` becomes `id`), plus the two display-only fields
 * (initials, avatar colour) that the UI derives so the server doesn't have to store them.
 */
export const contactSchema = z
  .object({
    _id: z.coerce.string(),
    name: z.string(),
    email: optionalText,
    phone: optionalText,
    type: z
      .enum(CONTACT_TYPES)
      .nullish()
      .transform((value) => value ?? null),
  })
  .transform(({ _id, ...contact }) => ({
    ...contact,
    id: _id,
    initials: getInitials(contact.name),
    tone: getContactTone(_id),
  }));

const paginationSchema = z
  .object({
    page: z.number(),
    limit: z.number(),
    total: z.number(),
    totalPages: z.number(),
  })
  // The API reports 0 pages for an empty list; the UI always has at least page 1.
  .transform((pagination) => ({
    ...pagination,
    totalPages: Math.max(1, pagination.totalPages),
  }));

export const contactsListResponseSchema = z.object({
  contacts: z.array(contactSchema),
  pagination: paginationSchema,
});

export const contactResponseSchema = z.object({ contact: contactSchema });

export type Contact = z.infer<typeof contactSchema>;
export type Pagination = z.infer<typeof paginationSchema>;
export type ContactsPageData = z.infer<typeof contactsListResponseSchema>;

/** The fields the create/edit form collects. Empty email/phone mean "not provided". */
export interface ContactDraft {
  name: string;
  email: string;
  phone: string;
  type: ContactType;
}

export interface ContactCounts {
  all: number;
  personal: number;
  professional: number;
}

export type ContactSort = "name" | "-name" | "createdAt" | "-createdAt";

export interface ListContactsParams {
  page: number;
  limit: number;
  type?: ContactType;
  search?: string;
  sort: ContactSort;
}
