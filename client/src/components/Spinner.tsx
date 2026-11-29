import { LoaderCircle } from "lucide-react";

type Props = {
  label?: string;
};

const Spinner = ({ label = "Loading..." }: Props) => {
  return (
    <div className="grid min-h-dvh place-items-center bg-slate-50 px-4 text-slate-600">
      <div
        role="status"
        aria-live="polite"
        className="flex flex-col items-center gap-3 text-center text-sm sm:flex-row sm:text-left sm:text-base"
      >
        <LoaderCircle
          aria-hidden="true"
          className="size-5 shrink-0 animate-spin text-blue-600 motion-reduce:animate-none sm:size-6"
        />
        <span>{label}</span>
      </div>
    </div>
  );
};

export default Spinner;
