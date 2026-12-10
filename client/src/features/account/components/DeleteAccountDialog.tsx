import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AlertTriangle, Trash2, X } from "lucide-react";
import {
  Button,
  Description,
  Dialog,
  DialogBackdrop,
  DialogPanel,
  DialogTitle,
} from "@headlessui/react";
import {
  deleteAccountSchema,
  type DeleteAccountInput,
} from "../account.schemas";
import { PasswordField } from "@/components/PasswordField";

interface Props {
  open: boolean;
  onClose: () => void;
  onConfirm: (
    data: DeleteAccountInput,
    setDialogError: ReturnType<typeof useForm<DeleteAccountInput>>["setError"],
  ) => Promise<void>;
  isPending: boolean;
}

export const DeleteAccountDialog = ({
  open,
  onClose,
  onConfirm,
  isPending,
}: Props) => {
  const [passwordVisible, setPasswordVisible] = useState(false);
  const titleId = "delete-account-title";

  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors },
  } = useForm<DeleteAccountInput>({
    resolver: zodResolver(deleteAccountSchema),
    defaultValues: { password: "" },
  });

  const handleClose = () => {
    reset();
    onClose();
  };

  const onSubmit = async (data: DeleteAccountInput) => {
    await onConfirm(data, setError);
  };

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      className="relative z-50"
      aria-labelledby={titleId}
    >
      <DialogBackdrop
        transition
        className="fixed inset-0 bg-slate-950/40 backdrop-blur-[2px] transition duration-200 ease-out data-closed:opacity-0"
      />
      <div className="fixed inset-0 w-screen overflow-y-auto p-4 sm:p-6">
        <div className="flex min-h-full items-center justify-center">
          <DialogPanel
            transition
            className="w-full max-w-md overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-[0_24px_80px_-24px_rgba(15,23,42,0.38)] transition duration-200 ease-out data-closed:scale-95 data-closed:opacity-0"
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-100 px-5 py-5 sm:px-6">
              <div className="flex items-start gap-3.5">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-rose-50 text-rose-600">
                  <AlertTriangle aria-hidden="true" className="size-[1.1rem]" />
                </span>
                <div>
                  <DialogTitle
                    id={titleId}
                    className="pt-0.5 text-base font-bold text-slate-900"
                  >
                    Delete your account?
                  </DialogTitle>
                  <Description className="mt-1 text-xs leading-5 text-slate-500">
                    This action is permanent and can&apos;t be undone.
                  </Description>
                </div>
              </div>
              <Button
                type="button"
                onClick={handleClose}
                aria-label="Close dialog"
                className="grid size-8 shrink-0 place-items-center rounded-lg text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
              >
                <X aria-hidden="true" className="size-4" />
              </Button>
            </div>
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="px-5 py-5 sm:px-6"
            >
              <p className="text-sm leading-6 text-slate-600">
                To confirm deletion, enter your password. Your account and
                associated data will be permanently removed.
              </p>

              <PasswordField
                label="Password"
                autoComplete="current-password"
                visible={passwordVisible}
                onToggle={() => setPasswordVisible((v) => !v)}
                error={errors.password?.message}
                {...register("password")}
              />

              {errors.root?.serverError && (
                <p
                  role="alert"
                  className="mt-3 rounded-lg bg-rose-50 p-2.5 text-xs font-medium text-rose-700"
                >
                  {errors.root.serverError.message}
                </p>
              )}
              <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
                <Button
                  type="button"
                  onClick={handleClose}
                  disabled={isPending}
                  className="inline-flex min-h-10 items-center justify-center rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 disabled:opacity-60"
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  disabled={isPending}
                  className="inline-flex min-h-10 items-center justify-center gap-2 rounded-xl bg-rose-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-rose-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-700 disabled:opacity-60"
                >
                  <Trash2 aria-hidden="true" className="size-4" />
                  {isPending ? "Deleting..." : "Delete account"}
                </Button>
              </div>
            </form>
          </DialogPanel>
        </div>
      </div>
    </Dialog>
  );
};
