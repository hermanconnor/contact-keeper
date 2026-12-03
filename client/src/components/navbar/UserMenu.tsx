import { Link, useLocation } from "react-router";
import { Menu, MenuButton, MenuItem, MenuItems } from "@headlessui/react";
import { ChevronDown, LogOut, UserRound } from "lucide-react";
import type { User } from "@/features/auth";
import { cn, getInitials } from "@/lib/utils";

interface Props {
  user: User;
  onLogout: () => Promise<void>;
}

export const UserMenu = ({ user, onLogout }: Props) => {
  const { pathname } = useLocation();
  const isAccount = pathname.startsWith("/account");
  const initials = getInitials(user.name);

  return (
    <Menu as="div" className="relative">
      <MenuButton
        aria-label={`Open account menu for ${user.name}`}
        className="group flex cursor-pointer items-center gap-2 rounded-full border border-transparent py-1 pr-2 pl-1 transition-colors hover:border-slate-200 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
      >
        <span
          aria-hidden="true"
          className="grid size-9 place-items-center rounded-full bg-[#e8efff] text-xs font-bold text-blue-700"
        >
          {initials}
        </span>
        <span className="hidden text-sm font-semibold text-slate-700 sm:inline">
          {user.name}
        </span>
        <ChevronDown
          aria-hidden="true"
          className="hidden size-4 text-slate-400 transition-transform group-data-open:rotate-180 sm:block"
        />
      </MenuButton>

      <MenuItems
        anchor="bottom end"
        transition
        className="z-50 w-60 origin-top-right rounded-2xl border border-slate-200 bg-white p-1.5 shadow-xl shadow-slate-900/10 transition duration-150 ease-out [--anchor-gap:0.5rem] focus:outline-none data-closed:translate-y-1 data-closed:opacity-0"
      >
        <div className="px-3 py-2.5">
          <p className="text-sm font-semibold text-slate-900">{user.name}</p>
          <p className="mt-0.5 truncate text-xs text-slate-500">{user.email}</p>
        </div>

        <div className="my-1 border-t border-slate-100" />

        <MenuItem>
          {({ focus }) => (
            <Link
              to="/account"
              aria-current={isAccount ? "page" : undefined}
              className={cn(
                "flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
                focus || isAccount
                  ? "bg-blue-50 text-blue-700"
                  : "text-slate-700",
              )}
            >
              <UserRound aria-hidden="true" className="size-4" />
              <span>Account</span>
            </Link>
          )}
        </MenuItem>

        <div className="my-1 border-t border-slate-100" />

        <MenuItem>
          {({ focus }) => (
            <button
              type="button"
              onClick={() => {
                onLogout();
              }}
              className={cn(
                "flex w-full cursor-pointer items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-sm font-medium transition-colors",
                focus ? "bg-rose-50 text-rose-700" : "text-slate-600",
              )}
            >
              <LogOut aria-hidden="true" className="size-4" />
              <span>Log out</span>
            </button>
          )}
        </MenuItem>
      </MenuItems>
    </Menu>
  );
};
