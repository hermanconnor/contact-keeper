import { useState } from "react";
import { Link } from "react-router";
import type { useForm } from "react-hook-form";
import { toast } from "sonner";
import {
  AlertTriangle,
  ArrowLeft,
  ShieldCheck,
  Trash2,
  UserRound,
} from "lucide-react";
import { Button } from "@headlessui/react";
import { useAccountMutations } from "../hooks/useAccountMutations";
import { useCurrentUser } from "../hooks/useCurrentUser";
import { getInitials } from "@/lib/utils";
import { applyApiError } from "@/lib/formErrors";
import type { DeleteAccountInput } from "../account.schemas";
import { ProfileInformationCard } from "./ProfileInformationCard";
import { PasswordSecurityCard } from "./PasswordSecurityCard";
import { DeleteAccountDialog } from "./DeleteAccountDialog";

export const AccountSettings = () => {
  const [deleteOpen, setDeleteOpen] = useState(false);

  const { data: user, isLoading } = useCurrentUser();
  const { deleteAccount } = useAccountMutations();

  const onDeleteConfirm = async (
    data: DeleteAccountInput,
    setDialogError: ReturnType<typeof useForm<DeleteAccountInput>>["setError"],
  ) => {
    try {
      await deleteAccount.mutateAsync(data);
      setDeleteOpen(false);
      toast.success("Your account has been deleted.");
    } catch (error) {
      applyApiError(error, setDialogError, { fields: ["password"] });
    }
  };

  const avatarText = isLoading ? "…" : getInitials(user?.name ?? "") || "U";

  return (
    <div className="mx-auto max-w-7xl px-4 pt-7 pb-14 sm:px-6 sm:pt-9 lg:px-8">
      <nav
        aria-label="Breadcrumb"
        className="mb-5 flex items-center gap-2 text-xs font-medium text-slate-500"
      >
        <Link
          to="/contacts"
          className="inline-flex items-center gap-1.5 transition-colors hover:text-blue-700 focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
        >
          <ArrowLeft aria-hidden="true" className="size-3.5" /> Contacts
        </Link>
        <span aria-hidden="true" className="text-slate-300">
          /
        </span>
        <span aria-current="page" className="text-slate-700">
          Account
        </span>
      </nav>

      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="mb-2 flex items-center gap-1.5 text-xs font-semibold tracking-[0.13em] text-blue-600 uppercase">
            <ShieldCheck aria-hidden="true" className="size-3.5" /> Your
            settings
          </p>
          <h1 className="text-3xl font-bold tracking-[-0.055em] text-slate-950 sm:text-[2.15rem]">
            Account
          </h1>
          <p className="mt-2 max-w-xl text-sm leading-6 text-slate-600">
            Manage your profile, password, and account access.
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 self-start rounded-full border border-blue-100 bg-blue-50/70 px-3 py-1.5 text-[11px] font-semibold text-blue-700 sm:self-auto">
          <span className="size-1.5 rounded-full bg-blue-500" /> Personal
          account
        </span>
      </div>

      <section
        aria-label="Account overview"
        className="mt-7 flex flex-col gap-4 rounded-2xl border border-slate-200/90 bg-white p-4 shadow-[0_4px_18px_-16px_rgba(15,23,42,0.28)] sm:flex-row sm:items-center sm:justify-between sm:p-5"
      >
        <div className="flex min-w-0 items-center gap-4">
          <span
            aria-hidden="true"
            className="grid size-14 shrink-0 place-items-center rounded-2xl bg-blue-100 text-base font-bold text-blue-700"
          >
            {avatarText}
          </span>
          <div className="min-w-0">
            <p className="truncate text-base font-bold tracking-tight text-slate-900">
              {isLoading ? "Loading..." : user?.name}
            </p>
            <p className="mt-1 truncate text-sm text-slate-500">
              {isLoading ? "Loading..." : user?.email}
            </p>
          </div>
        </div>

        <p className="inline-flex items-center gap-2 self-start rounded-xl bg-slate-50 px-3 py-2 text-xs font-medium text-slate-600 sm:self-auto">
          <UserRound aria-hidden="true" className="size-4 text-slate-400" />{" "}
          Profile overview
        </p>
      </section>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <ProfileInformationCard user={user} isLoading={isLoading} />
        <PasswordSecurityCard />
      </div>

      <section
        aria-labelledby="delete-section-title"
        className="mt-6 rounded-2xl border border-rose-200 bg-white p-5 shadow-[0_4px_18px_-16px_rgba(15,23,42,0.28)] sm:flex sm:items-center sm:justify-between sm:gap-6 sm:p-6"
      >
        <div className="flex items-start gap-3.5">
          <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-rose-50 text-rose-600">
            <AlertTriangle aria-hidden="true" className="size-[1.1rem]" />
          </span>
          <div>
            <h2
              id="delete-section-title"
              className="text-base font-bold tracking-tight text-slate-900"
            >
              Delete account
            </h2>
            <p className="mt-1 max-w-xl text-xs leading-5 text-slate-500">
              Permanently remove your account and its associated data. This
              action can&apos;t be undone.
            </p>
          </div>
        </div>

        <Button
          type="button"
          onClick={() => setDeleteOpen(true)}
          className="mt-4 inline-flex min-h-10 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-xl border border-rose-200 bg-white px-4 py-2 text-sm font-semibold text-rose-700 transition-colors hover:bg-rose-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600 sm:mt-0"
        >
          <Trash2 aria-hidden="true" className="size-4" /> Delete account
        </Button>
      </section>

      <DeleteAccountDialog
        open={deleteOpen}
        onClose={() => setDeleteOpen(false)}
        onConfirm={onDeleteConfirm}
        isPending={deleteAccount.isPending}
      />
    </div>
  );
};
