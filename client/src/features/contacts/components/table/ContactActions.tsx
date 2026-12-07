import { Button } from "@headlessui/react";
import { ArrowRight, Pencil, Trash2 } from "lucide-react";
import type { Contact } from "@/features/contacts/contact.schemas";

interface Props {
  contact: Contact;
  onDetails: (contact: Contact) => void;
  onEdit: (contact: Contact) => void;
  onDelete: (contact: Contact) => void;
}

export const ContactActions = ({
  contact,
  onDelete,
  onDetails,
  onEdit,
}: Props) => {
  return (
    <div className="flex items-center justify-end gap-1">
      <Button
        type="button"
        onClick={() => onDetails(contact)}
        aria-label={`View ${contact.name}`}
        className="grid size-9 cursor-pointer place-items-center rounded-lg text-slate-400 transition-colors hover:bg-blue-50 hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-blue-600"
      >
        <ArrowRight aria-hidden="true" className="size-4" />
      </Button>
      <Button
        type="button"
        onClick={() => onEdit(contact)}
        aria-label={`Edit ${contact.name}`}
        className="grid size-9 cursor-pointer place-items-center rounded-lg text-slate-400 transition-colors hover:bg-blue-50 hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-blue-600"
      >
        <Pencil aria-hidden="true" className="size-4" />
      </Button>
      <Button
        type="button"
        onClick={() => onDelete(contact)}
        aria-label={`Delete ${contact.name}`}
        className="grid size-9 cursor-pointer place-items-center rounded-lg text-slate-400 transition-colors hover:bg-rose-50 hover:text-rose-600 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-rose-600"
      >
        <Trash2 aria-hidden="true" className="size-4" />
      </Button>
    </div>
  );
};
