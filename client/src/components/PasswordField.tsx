import type { ComponentProps, ReactNode } from "react";
import { Button } from "@headlessui/react";
import { Eye, EyeOff, LockKeyhole } from "lucide-react";
import { TextField } from "./TextField";

interface Props extends ComponentProps<"input"> {
  label: string;
  error?: string;
  visible: boolean;
  onToggle: () => void;
  startIcon?: ReactNode;
}

export function PasswordField({
  label,
  error,
  visible,
  onToggle,
  startIcon = <LockKeyhole className="size-4" />,
  ...inputProps
}: Props) {
  return (
    <TextField
      label={label}
      error={error}
      type={visible ? "text" : "password"}
      startIcon={startIcon}
      endAction={
        <Button
          type="button"
          onClick={onToggle}
          aria-label={`${visible ? "Hide" : "Show"} ${label.toLowerCase()}`}
          aria-pressed={visible}
          className="absolute top-1/2 right-2 grid size-9 -translate-y-1/2 cursor-pointer place-items-center rounded-lg text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-blue-600"
        >
          {visible ? (
            <EyeOff aria-hidden="true" className="size-4" />
          ) : (
            <Eye aria-hidden="true" className="size-4" />
          )}
        </Button>
      }
      {...inputProps}
    />
  );
}
