import { ContactRound } from "lucide-react";
import { Link } from "react-router";

const AuthBrand = () => {
  return (
    <Link
      to="/"
      className="inline-flex items-center gap-2.5 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600"
    >
      <span className="grid size-10 place-items-center rounded-[0.95rem] bg-blue-600 text-white shadow-sm shadow-blue-200">
        <ContactRound aria-hidden="true" className="size-5" strokeWidth={2.1} />
      </span>
      <span className="text-base font-bold tracking-[-0.045em] text-slate-900">
        Contact Keeper
      </span>
    </Link>
  );
};

export default AuthBrand;
