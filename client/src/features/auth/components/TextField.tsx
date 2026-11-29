import { cn } from "@/lib/utils";
import { useId, type ComponentProps, type Ref } from "react";

interface Props extends ComponentProps<"input"> {
  label: string;
  error?: string | undefined;
  ref?: Ref<HTMLInputElement>;
}

export const TextField = ({
  label,
  error,
  ref,
  className,
  ...inputProps
}: Props) => {
  const id = useId();
  const errorId = `${id}-error`;

  const hasError = Boolean(error);

  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-slate-700">
        {label}
      </label>

      <input
        id={id}
        ref={ref}
        aria-invalid={hasError ? true : undefined}
        aria-describedby={hasError ? errorId : undefined}
        className={cn(
          "mt-1 block w-full rounded-md border bg-white px-3 py-2 text-sm text-slate-900 shadow-sm outline-none focus:ring-2 focus:ring-blue-500",
          hasError ? "border-red-500" : "border-slate-300",
          className,
        )}
        {...inputProps}
      />

      {hasError && (
        <p id={errorId} className="mt-1 text-sm text-red-600">
          {error}
        </p>
      )}
    </div>
  );
};
