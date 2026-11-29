import { Link } from "react-router";
import { BrandMark } from "./BrandMark";

const Footer = () => {
  return (
    <footer className="border-t border-slate-200/80 bg-white px-5 py-7 sm:px-8 lg:px-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 sm:flex-row">
        <Link
          to="/"
          className="inline-flex items-center gap-2.5 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600"
        >
          <BrandMark />
          <span className="text-sm font-bold tracking-[-0.04em] text-slate-800">
            Contact Keeper
          </span>
        </Link>

        <p className="text-xs text-slate-500">
          A little more connected, every day.
        </p>
        <p className="text-xs text-slate-500">
          © {new Date().getFullYear()} Contact Keeper
        </p>
      </div>
    </footer>
  );
};

export default Footer;
