import { Link } from "react-router";
import { ArrowUpRight } from "lucide-react";
import { BrandMark } from "./BrandMark";

const Header = () => {
  return (
    <header className="relative z-10 border-b border-slate-200/70 bg-white/90">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
        <Link
          to="/"
          className="group inline-flex items-center gap-3 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600"
        >
          <BrandMark />
          <span className="text-[1.05rem] font-bold tracking-[-0.04em] text-slate-900">
            Contact Keeper
          </span>
        </Link>

        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-8 md:flex"
        >
          <a
            href="#features"
            className="text-sm font-medium text-slate-600 transition-colors hover:text-blue-700 focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600"
          >
            Features
          </a>
          <a
            href="#how-it-works"
            className="text-sm font-medium text-slate-600 transition-colors hover:text-blue-700 focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600"
          >
            How it works
          </a>
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <Link
            to="/login"
            className="hidden rounded-full px-3 py-2 text-sm font-semibold whitespace-nowrap text-slate-700 transition-colors hover:bg-slate-100 hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 sm:inline-flex sm:px-4"
          >
            Log in
          </Link>
          <Link
            to="/register"
            className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-full bg-blue-600 px-3 py-2 text-sm font-semibold whitespace-nowrap text-white shadow-sm shadow-blue-200 transition-all hover:-translate-y-0.5 hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 sm:gap-2 sm:px-5"
          >
            <span className="sm:hidden">Sign up</span>
            <span className="hidden sm:inline">Get started</span>{" "}
            <ArrowUpRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Header;
