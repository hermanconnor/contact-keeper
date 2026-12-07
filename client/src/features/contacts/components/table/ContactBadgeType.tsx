import {
  CONTACT_TYPE_LABELS,
  type ContactType,
} from "@/features/contacts/contacts.constants";
import { cn } from "@/lib/utils";

export function ContactTypeBadge({ type }: { type: ContactType | null }) {
  const badgeStyle =
    type === "professional"
      ? "border-indigo-100 bg-indigo-50 text-indigo-700"
      : type === "personal"
        ? "border-blue-100 bg-blue-50 text-blue-700"
        : "border-slate-200 bg-slate-50 text-slate-600";

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-1 text-[11px] font-semibold",
        badgeStyle,
      )}
    >
      {type ? CONTACT_TYPE_LABELS[type] : "Uncategorized"}
    </span>
  );
}
