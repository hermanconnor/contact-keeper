import { Link, useLocation } from "react-router";
import type { User } from "@/features/auth";
import { Brand } from "../Brand";
import { cn } from "@/lib/utils";
import { UserMenu } from "./UserMenu";

interface Props {
  user: User;
  onLogout: () => Promise<void>;
}

export const AuthenticatedHeader = ({ user, onLogout }: Props) => {
  const { pathname } = useLocation();
  const isContacts = pathname.startsWith("/contacts");

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-8 px-4 sm:px-6 lg:px-8">
        <Brand />

        <nav
          aria-label="Main navigation"
          className="hidden h-full items-center gap-1 md:flex"
        >
          <Link
            to="/"
            className="inline-flex h-full items-center px-3 text-sm font-medium text-slate-500 transition-colors hover:text-blue-700 focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-blue-600"
          >
            Home
          </Link>
          <Link
            to="/contacts"
            aria-current={isContacts ? "page" : undefined}
            className={cn(
              "relative inline-flex h-full items-center px-3 text-sm transition-colors focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-blue-600",
              isContacts
                ? "font-semibold text-blue-700 after:absolute after:inset-x-3 after:bottom-0 after:h-0.5 after:rounded-full after:bg-blue-600"
                : "font-medium text-slate-500 hover:text-blue-700",
            )}
          >
            Contacts
          </Link>
        </nav>

        <div className="ml-auto flex items-center gap-3 sm:gap-4">
          <UserMenu user={user} onLogout={onLogout} />
        </div>
      </div>
    </header>
  );
};
