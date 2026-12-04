import { Link, useLocation } from "react-router";
import { ArrowUpRight } from "lucide-react";
import { useAuth } from "@/features/auth";
import { Brand } from "../Brand";
import { UserMenu } from "./UserMenu";
import { cn } from "@/lib/utils";

export const Header = () => {
  const { pathname } = useLocation();
  const { status, user, logout } = useAuth();

  const isHomePage = pathname === "/";
  const isContactsPage = pathname.startsWith("/contacts");

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        <Brand />

        {/* Center navigation */}
        <nav
          aria-label="Main navigation"
          className="hidden h-full items-center gap-1 md:flex"
        >
          {isHomePage ? (
            <>
              <a
                href="#features"
                className="inline-flex h-full items-center px-3 text-sm font-medium text-slate-600 transition-colors hover:text-blue-700 focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-blue-600"
              >
                Features
              </a>
              <a
                href="#how-it-works"
                className="inline-flex h-full items-center px-3 text-sm font-medium text-slate-600 transition-colors hover:text-blue-700 focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-blue-600"
              >
                How it works
              </a>
            </>
          ) : (
            <>
              <Link
                to="/"
                className="inline-flex h-full items-center px-3 text-sm font-medium text-slate-500 transition-colors hover:text-blue-700 focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-blue-600"
              >
                Home
              </Link>
              <Link
                to="/contacts"
                aria-current={isContactsPage ? "page" : undefined}
                className={cn(
                  "relative inline-flex h-full items-center px-3 text-sm transition-colors focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-blue-600",
                  isContactsPage
                    ? "font-semibold text-blue-700 after:absolute after:inset-x-3 after:bottom-0 after:h-0.5 after:rounded-full after:bg-blue-600"
                    : "font-medium text-slate-500 hover:text-blue-700",
                )}
              >
                Contacts
              </Link>
            </>
          )}
        </nav>

        {/* Right-side auth actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          {status === "loading" ? (
            /* skeleton while checking session in background */
            <div className="h-[45.6px] w-[164.85px] animate-pulse rounded-full bg-slate-50/70">
              <div
                aria-hidden="true"
                className="flex items-center gap-2 rounded-full py-1 pr-2 pl-1"
              >
                <div className="size-9 animate-pulse rounded-full bg-slate-200/80" />
                <div className="hidden h-4 w-20 animate-pulse rounded-md bg-slate-200/70 sm:block" />
              </div>
            </div>
          ) : status === "authenticated" && user ? (
            <UserMenu user={user} onLogout={logout} />
          ) : (
            <>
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
            </>
          )}
        </div>
      </div>
    </header>
  );
};
