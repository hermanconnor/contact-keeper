import { useState } from "react";
import { Trash2 } from "lucide-react";
import { Button } from "@headlessui/react";
import type { Contact } from "@/features/contacts/contact.schemas";
import { DialogFrame } from "./DialogFrame";
import { DialogHeader } from "./DialogHeader";

interface Props {
  open: boolean;
  contact: Contact | null;
  onClose: () => void;
  onConfirm: (contact: Contact) => Promise<void>;
}

export const ContactDeleteDialog = ({
  open,
  contact,
  onClose,
  onConfirm,
}: Props) => {
  const titleId = "contact-delete-title";
  const [isDeleting, setIsDeleting] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleConfirm = async () => {
    if (!contact) return;

    setErrorMessage(null);
    setIsDeleting(true);

    try {
      await onConfirm(contact);
      onClose();
    } catch (err) {
      setErrorMessage(
        err instanceof Error
          ? err.message
          : "Could not remove contact. Please try again.",
      );
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <DialogFrame
      open={open && Boolean(contact)}
      onClose={onClose}
      labelledBy={titleId}
    >
      <DialogHeader
        title="Remove this contact?"
        description={
          contact
            ? `Remove ${contact.name} from your address book.`
            : "Remove this contact from your address book."
        }
        titleId={titleId}
        variant="delete"
      />

      <div className="px-5 py-5 sm:px-6">
        <p className="rounded-xl border border-rose-100 bg-rose-50/70 px-4 py-3 text-xs leading-5 text-rose-800">
          This permanently removes the contact from your address book.
        </p>

        {errorMessage && (
          <p
            role="alert"
            className="mt-3 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-700"
          >
            {errorMessage}
          </p>
        )}

        <div className="mt-5 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          <Button
            type="button"
            disabled={isDeleting}
            onClick={onClose}
            className="inline-flex min-h-10 cursor-pointer items-center justify-center rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 disabled:opacity-50"
          >
            Keep contact
          </Button>
          <Button
            type="button"
            disabled={isDeleting}
            onClick={() => {
              handleConfirm();
            }}
            className="inline-flex min-h-10 cursor-pointer items-center justify-center gap-2 rounded-xl bg-rose-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-rose-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-700 disabled:opacity-50"
          >
            <Trash2 aria-hidden="true" className="size-4" />
            <span>{isDeleting ? "Removing…" : "Remove contact"}</span>
          </Button>
        </div>
      </div>
    </DialogFrame>
  );
};
