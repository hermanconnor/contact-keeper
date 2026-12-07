import { Button } from "@headlessui/react";
import { Phone, Search } from "lucide-react";
import type { Contact } from "@/features/contacts/contact.schemas";
import { cn } from "@/lib/utils";
import { ContactTypeBadge } from "./ContactBadgeType";
import { ContactActions } from "./ContactActions";

interface Props {
  contacts: Contact[];
  isFetching?: boolean;
  onDetails: (contact: Contact) => void;
  onEdit: (contact: Contact) => void;
  onDelete: (contact: Contact) => void;
  onClearFilters: () => void;
}

export const ContactTable = ({
  contacts,
  isFetching = false,
  onDetails,
  onEdit,
  onDelete,
  onClearFilters,
}: Props) => {
  if (contacts.length === 0) {
    return (
      <div className="px-6 py-16 text-center sm:py-20">
        <span className="mx-auto grid size-12 place-items-center rounded-2xl bg-blue-50 text-blue-600">
          <Search aria-hidden="true" className="size-5" />
        </span>
        <h3 className="mt-4 text-base font-bold text-slate-900">
          No contacts found
        </h3>
        <p className="mt-1 text-sm text-slate-500">
          Try a different name, email, phone number, or category filter.
        </p>
        <Button
          type="button"
          onClick={onClearFilters}
          className="mt-4 inline-flex min-h-9 cursor-pointer items-center justify-center rounded-lg px-3 text-xs font-semibold text-blue-700 transition-colors hover:bg-blue-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
        >
          Clear filters
        </Button>
      </div>
    );
  }

  return (
    <div className={cn("transition-opacity", isFetching && "opacity-60")}>
      <div className="hidden overflow-x-auto sm:block">
        <table className="w-full min-w-195 border-collapse text-left">
          <caption className="sr-only">
            Contacts with their email, phone, category, and available actions.
          </caption>
          <thead>
            <tr className="border-b border-slate-100 bg-slate-50/70">
              <th
                scope="col"
                className="px-5 py-3.5 text-[11px] font-semibold tracking-[0.11em] text-slate-500 uppercase"
              >
                Contact
              </th>
              <th
                scope="col"
                className="px-4 py-3.5 text-[11px] font-semibold tracking-[0.11em] text-slate-500 uppercase"
              >
                Email
              </th>
              <th
                scope="col"
                className="px-4 py-3.5 text-[11px] font-semibold tracking-[0.11em] text-slate-500 uppercase"
              >
                Phone
              </th>
              <th
                scope="col"
                className="px-4 py-3.5 text-[11px] font-semibold tracking-[0.11em] text-slate-500 uppercase"
              >
                Type
              </th>
              <th
                scope="col"
                className="px-4 py-3.5 text-right text-[11px] font-semibold tracking-[0.11em] text-slate-500 uppercase"
              >
                <span className="sr-only">Actions</span>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {contacts.map((contact) => (
              <tr
                key={contact.id}
                className="group transition-colors hover:bg-blue-50/35"
              >
                <td className="px-5 py-3.5">
                  <Button
                    type="button"
                    onClick={() => onDetails(contact)}
                    className="flex min-w-0 cursor-pointer items-center gap-3 rounded-lg text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        "grid size-10 shrink-0 place-items-center rounded-full text-xs font-bold",
                        contact.tone,
                      )}
                    >
                      {contact.initials}
                    </span>
                    <span className="min-w-0 truncate text-sm font-semibold text-slate-800 group-hover:text-blue-700">
                      {contact.name}
                    </span>
                  </Button>
                </td>
                <td className="px-4 py-3.5 text-sm text-slate-600">
                  {contact.email || (
                    <span className="text-slate-400">Not provided</span>
                  )}
                </td>
                <td className="px-4 py-3.5 text-sm text-slate-600">
                  {contact.phone || (
                    <span className="text-slate-400">Not provided</span>
                  )}
                </td>
                <td className="px-4 py-3.5">
                  <ContactTypeBadge type={contact.type} />
                </td>
                <td className="px-4 py-2.5">
                  <ContactActions
                    contact={contact}
                    onDetails={onDetails}
                    onEdit={onEdit}
                    onDelete={onDelete}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <ul className="divide-y divide-slate-100 sm:hidden" aria-label="Contacts">
        {contacts.map((contact) => (
          <li key={contact.id} className="px-4 py-4">
            <div className="flex items-start gap-3">
              <span
                aria-hidden="true"
                className={cn(
                  "grid size-11 shrink-0 place-items-center rounded-full text-xs font-bold",
                  contact.tone,
                )}
              >
                {contact.initials}
              </span>
              <div className="min-w-0 flex-1">
                <Button
                  type="button"
                  onClick={() => onDetails(contact)}
                  className="block max-w-full cursor-pointer truncate text-left text-sm font-semibold text-slate-900 focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                >
                  {contact.name}
                </Button>
                <p className="mt-1 truncate text-xs text-slate-500">
                  {contact.email || "No email"}
                </p>
                <p className="mt-1 flex items-center gap-1.5 text-xs text-slate-500">
                  <Phone aria-hidden="true" className="size-3" />
                  <span>{contact.phone || "No phone"}</span>
                </p>
                <div className="mt-2.5">
                  <ContactTypeBadge type={contact.type} />
                </div>
              </div>
              <ContactActions
                contact={contact}
                onDetails={onDetails}
                onEdit={onEdit}
                onDelete={onDelete}
              />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};
