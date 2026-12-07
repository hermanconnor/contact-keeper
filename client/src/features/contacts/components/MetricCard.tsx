import type { UsersRound } from "lucide-react";
import { cn } from "@/lib/utils";

interface Props {
  icon: typeof UsersRound;
  label: string;
  value: number | null;
  note: string;
  tint: string;
}

export const MetricCard = ({ icon: Icon, label, value, note, tint }: Props) => {
  return (
    <article className="flex min-w-0 items-center gap-3 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-[0_2px_8px_-6px_rgba(15,23,42,0.2)] sm:gap-3.5">
      <span
        className={cn(
          "grid size-10 shrink-0 place-items-center rounded-xl",
          tint,
        )}
      >
        <Icon aria-hidden="true" className="size-[1.15rem]" strokeWidth={1.9} />
      </span>
      <span className="min-w-0">
        <span className="block truncate text-xs font-medium text-slate-500">
          {label}
        </span>
        <span className="mt-0.5 flex items-baseline gap-2">
          <span className="text-xl font-bold tracking-[-0.04em] text-slate-900">
            {value === null ? "—" : value.toString().padStart(2, "0")}
          </span>
          <span className="hidden truncate text-[11px] text-slate-400 sm:inline">
            {note}
          </span>
        </span>
      </span>
    </article>
  );
};
