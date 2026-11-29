import { ContactRound } from "lucide-react";
import { cn } from "@/lib/utils";

export const BrandMark = ({
  light = false,
  className,
}: {
  light?: boolean;
  className?: string;
}) => {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "grid size-10 place-items-center rounded-[0.95rem] text-white",
        light ? "bg-white/15" : "bg-blue-600 shadow-sm shadow-blue-200",
        className,
      )}
    >
      <ContactRound className="size-[1.3rem]" strokeWidth={2.1} />
    </span>
  );
};
