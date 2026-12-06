import { Button, DialogPanel } from "@headlessui/react";
import { Mail, Pencil, Phone } from "lucide-react";
import type { Contact } from "@/features/contacts/contact.schemas";
import { DialogFrame } from "./DialogFrame";
import { DialogHeader } from "./DialogHeader";
import { CONTACT_TYPE_LABELS } from "@/features/contacts/contacts.constants";

interface Props {
  open: boolean;
  contact: Contact | null;
  onClose: () => void;
  onEdit: (contact: Contact) => void;
}

export const ContactDetailsDialog = ({
  open,
  contact,
  onEdit,
  onClose,
}: Props) => {
  const titleId = "contact-details-title";

  return (
    <DialogFrame
      open={open && Boolean(contact)}
      onClose={onClose}
      labelledBy={titleId}
    >
      <DialogPanel className="contents">
        <DialogHeader
          title="Contact details"
          description="A closer look at this contact."
          titleId={titleId}
        />

        {contact && (
          <div className="px-5 py-6 sm:px-6">
            <div className="flex items-center gap-4">
              <span
                aria-hidden="true"
                className={`grid size-14 shrink-0 place-items-center rounded-2xl text-sm font-bold ${contact.tone}`}
              >
                {contact.initials}
              </span>
              <div className="min-w-0">
                <h3 className="truncate text-lg font-bold tracking-[-0.035em] text-slate-900">
                  {contact.name}
                </h3>
                <span className="mt-1 inline-flex items-center rounded-full border border-blue-100 bg-blue-50 px-2.5 py-1 text-[11px] font-semibold text-blue-700">
                  {contact.type
                    ? CONTACT_TYPE_LABELS[contact.type]
                    : "Uncategorized"}
                </span>
              </div>
            </div>

            <dl className="mt-6 divide-y divide-slate-100 rounded-xl border border-slate-100 px-4">
              <div className="flex items-start gap-3 py-3.5">
                <Mail
                  aria-hidden="true"
                  className="mt-0.5 size-4 shrink-0 text-slate-400"
                />
                <div className="min-w-0">
                  <dt className="text-[11px] font-semibold tracking-wide text-slate-400 uppercase">
                    Email
                  </dt>
                  <dd className="mt-1 text-sm break-all text-slate-700">
                    {contact.email || "Not provided"}
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3 py-3.5">
                <Phone
                  aria-hidden="true"
                  className="mt-0.5 size-4 shrink-0 text-slate-400"
                />
                <div className="min-w-0">
                  <dt className="text-[11px] font-semibold tracking-wide text-slate-400 uppercase">
                    Phone
                  </dt>
                  <dd className="mt-1 text-sm text-slate-700">
                    {contact.phone || "Not provided"}
                  </dd>
                </div>
              </div>
            </dl>

            <div className="mt-5 flex justify-end gap-2">
              <Button
                type="button"
                onClick={onClose}
                className="inline-flex min-h-10 cursor-pointer items-center justify-center rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
              >
                Close
              </Button>
              <Button
                type="button"
                onClick={() => {
                  onClose();
                  onEdit(contact);
                }}
                className="inline-flex min-h-10 cursor-pointer items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
              >
                <Pencil aria-hidden="true" className="size-3.5" />
                <span>Edit contact</span>
              </Button>
            </div>
          </div>
        )}
      </DialogPanel>
    </DialogFrame>
  );
};
