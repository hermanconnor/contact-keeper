import type { ComponentProps, ReactNode, Ref } from "react";
import { Description, Field, Input, Label } from "@headlessui/react";
import { cn } from "@/lib/utils";

interface Props extends ComponentProps<"input"> {
  label: string;
  error?: string;
  optional?: boolean;
  startIcon?: ReactNode;
  endAction?: ReactNode;
  ref?: Ref<HTMLInputElement>;
}

export const TextField = ({
  label,
  error,
  optional,
  startIcon,
  endAction,
  ref,
  className,
  ...inputProps
}: Props) => {
  const hasError = Boolean(error);

  return (
    <Field className="block">
      <div className="mb-2 flex items-baseline justify-between">
        <Label className="text-xs font-semibold text-slate-700">{label}</Label>
        {optional && (
          <span aria-hidden="true" className="text-xs text-slate-400">
            Optional
          </span>
        )}
      </div>

      <div className="relative block">
        {startIcon && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-slate-400"
          >
            {startIcon}
          </span>
        )}

        <Input
          ref={ref}
          invalid={hasError}
          className={cn(
            "block h-12 w-full rounded-xl border bg-white pr-4 text-sm text-slate-800 transition outline-none placeholder:text-slate-400 focus:border-blue-400 focus:ring-4 focus:ring-blue-100 data-invalid:border-rose-400 data-invalid:focus:border-rose-400 data-invalid:focus:ring-rose-100",
            startIcon ? "pl-11" : "pl-4",
            endAction && "pr-12",
            className,
          )}
          {...inputProps}
        />

        {endAction}
      </div>

      {hasError && (
        <Description className="mt-1.5 text-xs text-rose-600">
          {error}
        </Description>
      )}
    </Field>
  );
};
