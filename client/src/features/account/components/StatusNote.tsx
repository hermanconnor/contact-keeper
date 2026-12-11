import { Check } from "lucide-react";

export const StatusNote = ({ children }: { children: React.ReactNode }) => {
  return (
    <p
      role="status"
      className="mt-4 flex items-start gap-2 rounded-xl border border-blue-100 bg-blue-50/70 px-3.5 py-3 text-xs leading-5 text-blue-800"
    >
      <Check aria-hidden="true" className="mt-0.5 size-3.5 shrink-0" />
      <span>{children}</span>
    </p>
  );
};
