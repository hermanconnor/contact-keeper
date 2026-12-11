import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Mail, UserRound } from "lucide-react";
import { Button } from "@headlessui/react";
import { useAccountMutations } from "../hooks/useAccountMutations";
import { TextField } from "@/components/TextField";
import { applyApiError } from "@/lib/formErrors";
import {
  updateProfileSchema,
  type UpdateProfileInput,
} from "../account.schemas";

interface Props {
  user?: {
    name?: string | null;
    email?: string | null;
  };
  isLoading: boolean;
}

export const ProfileInformationCard = ({ user, isLoading }: Props) => {
  const { updateProfile } = useAccountMutations();

  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<UpdateProfileInput>({
    resolver: zodResolver(updateProfileSchema),
    defaultValues: { name: "", email: "" },
    values: user
      ? { name: user.name ?? "", email: user.email ?? "" }
      : undefined,
    resetOptions: {
      keepDirtyValues: true,
      keepErrors: true,
    },
  });

  const onSubmit = async (data: UpdateProfileInput) => {
    try {
      const updated = await updateProfile.mutateAsync(data);
      reset({ name: updated.name, email: updated.email });
      toast.success("Profile updated successfully.");
    } catch (error) {
      applyApiError(error, setError, {
        fields: ["name", "email"],
        conflictField: "email",
      });
    }
  };

  return (
    <section
      aria-labelledby="profile-section-title"
      className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-[0_4px_18px_-16px_rgba(15,23,42,0.28)] sm:p-6"
    >
      <div className="flex items-start gap-3.5">
        <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-blue-50 text-blue-600">
          <UserRound aria-hidden="true" className="size-[1.1rem]" />
        </span>
        <div>
          <h2
            id="profile-section-title"
            className="text-base font-bold tracking-tight text-slate-900"
          >
            Profile information
          </h2>
          <p className="mt-1 text-xs leading-5 text-slate-500">
            Update the name and email associated with your account.
          </p>
        </div>
      </div>

      <form className="mt-5 space-y-4" onSubmit={handleSubmit(onSubmit)}>
        <TextField
          label="Full name"
          type="text"
          autoComplete="name"
          placeholder="Alex Morgan"
          startIcon={<UserRound className="size-4" />}
          disabled={isLoading || isSubmitting}
          error={errors.name?.message}
          {...register("name")}
        />

        <TextField
          label="Email address"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          startIcon={<Mail className="size-4" />}
          disabled={isLoading || isSubmitting}
          error={errors.email?.message}
          {...register("email")}
        />

        <div className="flex justify-end border-t border-slate-100 pt-4">
          <Button
            type="submit"
            disabled={isLoading || isSubmitting || updateProfile.isPending}
            className="inline-flex min-h-10 cursor-pointer items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 disabled:opacity-60"
          >
            {isSubmitting || updateProfile.isPending
              ? "Saving..."
              : "Save profile"}
          </Button>
        </div>
      </form>
    </section>
  );
};
