import { useEffect, type SubmitEvent } from "react";
import { useForm } from "react-hook-form";
import { ContactRound, Mail, Phone } from "lucide-react";
import {
  Button,
  Description,
  DialogTitle,
  Radio,
  RadioGroup,
} from "@headlessui/react";
import type {
  Contact,
  ContactDraft,
} from "@/features/contacts/contact.schemas";
import { DialogFrame } from "./DialogFrame";
import { TextField } from "@/components/TextField";
import {
  CONTACT_TYPE_LABELS,
  CONTACT_TYPES,
  type ContactType,
} from "@/features/contacts/contacts.constants";
import { cn } from "@/lib/utils";

interface Props {
  open: boolean;
  contact?: Contact;
  onClose: () => void;
  onSave: (draft: ContactDraft) => Promise<void>;
}

export const ContactEditorDialog = ({
  contact,
  open,
  onClose,
  onSave,
}: Props) => {
  const isEdit = Boolean(contact);
  const titleId = "contact-editor-title";

  const {
    register,
    handleSubmit,
    reset,
    watch,
    setValue,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<ContactDraft>({
    defaultValues: {
      name: contact?.name ?? "",
      email: contact?.email ?? "",
      phone: contact?.phone ?? "",
      type: contact?.type ?? "personal",
    },
  });

  useEffect(() => {
    if (open) {
      reset({
        name: contact?.name ?? "",
        email: contact?.email ?? "",
        phone: contact?.phone ?? "",
        type: contact?.type ?? "personal",
      });
    }
  }, [open, contact, reset]);

  const selectedType = watch("type");

  const submitForm = handleSubmit(async (values) => {
    try {
      await onSave(values);
      onClose();
    } catch (err) {
      setError("root.serverError", {
        type: "server",
        message:
          err instanceof Error
            ? err.message
            : "Could not save contact. Please try again.",
      });
    }
  });

  const handleFormSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    submitForm(event);
  };

  return (
    <DialogFrame open={open} onClose={onClose} labelledBy={titleId}>
      <div className="flex items-start gap-3.5 border-b border-slate-100 px-5 py-5 sm:px-6">
        <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-blue-50 text-blue-600">
          <ContactRound aria-hidden="true" className="size-[1.1rem]" />
        </span>
        <div>
          <DialogTitle
            id={titleId}
            className="pt-0.5 text-base font-bold tracking-tight text-slate-900"
          >
            {isEdit ? "Edit contact" : "Add a contact"}
          </DialogTitle>
          <Description className="mt-1 text-xs leading-5 text-slate-500">
            {isEdit
              ? `Update details for ${contact?.name}.`
              : "Add someone to your address book."}
          </Description>
        </div>
      </div>

      <form
        onSubmit={handleFormSubmit}
        noValidate
        className="px-5 py-5 sm:px-6 sm:py-6"
      >
        <div className="space-y-4">
          <TextField
            label="Full name"
            required
            autoComplete="name"
            placeholder="Jamie Morgan"
            error={errors.name?.message}
            {...register("name", {
              required: "Name is required",
              validate: (value) =>
                value.trim().length > 0 || "Name cannot be blank",
            })}
          />

          <div className="grid gap-4 sm:grid-cols-2">
            <TextField
              label="Email address"
              type="email"
              autoComplete="email"
              placeholder="name@example.com"
              startIcon={<Mail aria-hidden="true" className="size-4" />}
              error={errors.email?.message}
              {...register("email")}
            />

            <TextField
              label="Phone number"
              type="tel"
              autoComplete="tel"
              placeholder="+1 (555) 000-0000"
              startIcon={<Phone aria-hidden="true" className="size-4" />}
              error={errors.phone?.message}
              {...register("phone")}
            />
          </div>

          <div>
            <span className="mb-2 block text-xs font-semibold text-slate-700">
              Type
            </span>
            <RadioGroup
              value={selectedType}
              onChange={(nextType: ContactType) =>
                setValue("type", nextType, { shouldDirty: true })
              }
              aria-label="Contact type"
              className="grid grid-cols-2 gap-2"
            >
              {CONTACT_TYPES.map((type) => (
                <Radio
                  key={type}
                  value={type}
                  className={cn(
                    "flex cursor-pointer items-center justify-center rounded-xl border px-3 py-2.5 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600",
                    "border-slate-200 bg-white text-slate-600 hover:bg-slate-50 data-checked:border-blue-200 data-checked:bg-blue-50 data-checked:text-blue-700",
                  )}
                >
                  {CONTACT_TYPE_LABELS[type]}
                </Radio>
              ))}
            </RadioGroup>
          </div>
        </div>

        {errors.root?.serverError?.message && (
          <p
            role="alert"
            className="mt-4 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-700"
          >
            {errors.root.serverError.message}
          </p>
        )}

        <div className="mt-6 flex flex-col-reverse gap-2 border-t border-slate-100 pt-4 sm:flex-row sm:justify-end">
          <Button
            type="button"
            disabled={isSubmitting}
            onClick={onClose}
            className="inline-flex min-h-10 cursor-pointer items-center justify-center rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 disabled:opacity-50"
          >
            Cancel
          </Button>
          <Button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex min-h-10 cursor-pointer items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 disabled:opacity-50"
          >
            {isSubmitting ? "Saving…" : isEdit ? "Save changes" : "Add contact"}
          </Button>
        </div>
      </form>
    </DialogFrame>
  );
};
