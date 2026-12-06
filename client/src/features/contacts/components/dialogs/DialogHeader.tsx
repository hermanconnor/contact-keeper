import { Description, DialogTitle } from "@headlessui/react";
import { ContactRound, Trash2 } from "lucide-react";

interface Props {
  title: string;
  description: string;
  titleId: string;
  variant?: "contact" | "delete";
}

export const DialogHeader = ({
  title,
  description,
  titleId,
  variant,
}: Props) => {
  const Icon = variant === "delete" ? Trash2 : ContactRound;

  return (
    <div className="flex items-start gap-3.5 border-b border-slate-100 px-5 py-5 sm:px-6">
      <span
        className={`grid size-10 shrink-0 place-items-center rounded-xl ${
          variant === "delete"
            ? "bg-rose-50 text-rose-600"
            : "bg-blue-50 text-blue-600"
        }`}
      >
        <Icon aria-hidden="true" className="size-[1.1rem]" />
      </span>
      <div>
        <DialogTitle
          id={titleId}
          className="pt-0.5 text-base font-bold tracking-tight text-slate-900"
        >
          {title}
        </DialogTitle>
        <Description className="mt-1 text-xs leading-5 text-slate-500">
          {description}
        </Description>
      </div>
    </div>
  );
};
