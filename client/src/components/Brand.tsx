import { Link } from "react-router";
import { ContactRound } from "lucide-react";

export const Brand = () => {
  return (
    <Link
      to="/"
      className="group inline-flex items-center gap-2.5 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600"
    >
      <span className="grid size-10 place-items-center rounded-[0.9rem] bg-blue-600 text-white shadow-sm shadow-blue-200">
        <ContactRound
          aria-hidden="true"
          className="size-[1.3rem]"
          strokeWidth={2.1}
        />
      </span>
      <span className="text-base font-bold tracking-[-0.045em] text-slate-900">
        Contact Keeper
      </span>
    </Link>
  );
};
