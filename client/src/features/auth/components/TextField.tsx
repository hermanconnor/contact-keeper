import { cn } from "@/lib/utils";
import { useId, type ComponentProps, type ReactNode, type Ref } from "react";

interface Props extends ComponentProps<"input"> {
  label: string;
  error?: string | undefined;
  startIcon?: ReactNode;
  endAction?: ReactNode;
  ref?: Ref<HTMLInputElement>;
}

export const TextField = ({
  label,
  error,
  startIcon,
  endAction,
  ref,
  className,
  id: externalId,
  ...inputProps
}: Props) => {
  const generatedId = useId();
  const id = externalId || generatedId;
  const errorId = `${id}-error`;
  const hasError = Boolean(error);

  return (
    <div className="block">
      <label
        htmlFor={id}
        className="mb-2 block text-xs font-semibold text-slate-700"
      >
        {label}
      </label>

      <div className="relative block">
        {startIcon && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-slate-400"
          >
            {startIcon}
          </span>
        )}

        <input
          id={id}
          ref={ref}
          aria-invalid={hasError ? true : undefined}
          aria-describedby={hasError ? errorId : undefined}
          className={cn(
            "block h-12 w-full rounded-xl border bg-white pr-4 text-sm text-slate-800 transition outline-none placeholder:text-slate-400 focus:border-blue-400 focus:ring-4 focus:ring-blue-100",
            startIcon ? "pl-11" : "pl-4",
            endAction && "pr-12",
            hasError
              ? "border-rose-400 focus:border-rose-400 focus:ring-rose-100"
              : "border-slate-200",
            className,
          )}
          {...inputProps}
        />

        {endAction}
      </div>

      {hasError && (
        <p id={errorId} role="alert" className="mt-1.5 text-xs text-rose-600">
          {error}
        </p>
      )}
    </div>
  );
};
