import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { KeyRound, LockKeyhole } from "lucide-react";
import { Button } from "@headlessui/react";
import { useAccountMutations } from "../hooks/useAccountMutations";
import { PasswordField } from "@/components/PasswordField";
import { applyApiError } from "@/lib/formErrors";
import {
  changePasswordFormSchema,
  type ChangePasswordFormValues,
  type ChangePasswordInput,
} from "../account.schemas";

export const PasswordSecurityCard = () => {
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [newPasswordVisible, setNewPasswordVisible] = useState(false);
  const [confirmationVisible, setConfirmationVisible] = useState(false);

  const { changePassword } = useAccountMutations();

  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<ChangePasswordFormValues>({
    resolver: zodResolver(changePasswordFormSchema),
    defaultValues: {
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    },
  });

  const onSubmit = async ({
    confirmPassword: _confirmPassword,
    ...payload
  }: ChangePasswordFormValues) => {
    const apiPayload: ChangePasswordInput = payload;
    try {
      await changePassword.mutateAsync(apiPayload);
      reset();
      toast.success("Password updated successfully.");
    } catch (error) {
      applyApiError(error, setError, {
        fields: ["currentPassword", "newPassword"],
      });
    }
  };

  const isPending = isSubmitting || changePassword.isPending;

  return (
    <section
      aria-labelledby="security-section-title"
      className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-[0_4px_18px_-16px_rgba(15,23,42,0.28)] sm:p-6"
    >
      <div className="flex items-start gap-3.5">
        <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-indigo-50 text-indigo-600">
          <KeyRound aria-hidden="true" className="size-[1.1rem]" />
        </span>
        <div>
          <h2
            id="security-section-title"
            className="text-base font-bold tracking-tight text-slate-900"
          >
            Password &amp; security
          </h2>
          <p className="mt-1 text-xs leading-5 text-slate-500">
            Choose a strong password you don&apos;t use elsewhere.
          </p>
        </div>
      </div>

      <form className="mt-5 space-y-4" onSubmit={handleSubmit(onSubmit)}>
        <PasswordField
          label="Current Password"
          autoComplete="current-password"
          visible={passwordVisible}
          onToggle={() => setPasswordVisible((v) => !v)}
          disabled={isPending}
          error={errors.currentPassword?.message}
          {...register("currentPassword")}
        />

        <div className="grid gap-4 sm:grid-cols-2">
          <PasswordField
            label="New Password"
            autoComplete="new-password"
            visible={newPasswordVisible}
            onToggle={() => setNewPasswordVisible((v) => !v)}
            disabled={isPending}
            error={errors.newPassword?.message}
            {...register("newPassword")}
          />

          <PasswordField
            label="Confirm New Password"
            autoComplete="new-password"
            visible={confirmationVisible}
            onToggle={() => setConfirmationVisible((v) => !v)}
            disabled={isPending}
            error={errors.confirmPassword?.message}
            {...register("confirmPassword")}
          />
        </div>

        <div className="flex justify-end border-t border-slate-100 pt-4">
          <Button
            type="submit"
            disabled={isPending}
            className="inline-flex min-h-10 cursor-pointer items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 disabled:opacity-60"
          >
            <LockKeyhole aria-hidden="true" className="size-4" />
            {isPending ? "Updating..." : "Update password"}
          </Button>
        </div>
      </form>
    </section>
  );
};
