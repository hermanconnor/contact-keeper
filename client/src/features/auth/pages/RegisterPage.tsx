import { Link } from "react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { TextField } from "../components/TextField";
import { useAuth } from "../hooks/useAuth";
import { registerSchema, type RegisterFormValues } from "../auth.schemas";
import { applyApiError } from "@/lib/formErrors";

const RegisterPage = () => {
  const { register: registerAccount } = useAuth();

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: { name: "", email: "", password: "", confirmPassword: "" },
  });

  const onSubmit = handleSubmit(
    async ({ confirmPassword: _confirm, ...values }) => {
      try {
        await registerAccount(values);
      } catch (error) {
        applyApiError(error, setError, {
          fields: ["name", "email", "password"],
          conflictField: "email",
        });
      }
    },
  );

  return (
    <section className="grid min-h-screen place-items-center bg-slate-50 p-6">
      <div className="w-full max-w-sm">
        <h1 className="text-center text-2xl font-semibold text-slate-900">
          Create your account
        </h1>
        <p className="mt-1 text-center text-sm text-slate-600">
          Start keeping your contacts in one place
        </p>

        <div className="mt-6 rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
          <form onSubmit={onSubmit} noValidate className="space-y-4">
            <TextField
              label="Name"
              type="text"
              autoComplete="name"
              error={errors.name?.message}
              {...register("name")}
            />
            <TextField
              label="Email"
              type="email"
              autoComplete="email"
              error={errors.email?.message}
              {...register("email")}
            />
            <TextField
              label="Password"
              type="password"
              autoComplete="new-password"
              error={errors.password?.message}
              {...register("password")}
            />
            <TextField
              label="Confirm password"
              type="password"
              autoComplete="new-password"
              error={errors.confirmPassword?.message}
              {...register("confirmPassword")}
            />

            {errors.root?.serverError && (
              <p
                role="alert"
                className="rounded-md bg-red-50 p-3 text-sm text-red-700"
              >
                {errors.root.serverError.message}
              </p>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full cursor-pointer rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-500 disabled:opacity-60"
            >
              {isSubmitting ? "Creating account…" : "Create account"}
            </button>
          </form>
        </div>

        <p className="mt-4 text-center text-sm text-slate-600">
          Already have an account?{" "}
          <Link
            to="/login"
            className="font-medium text-blue-600 hover:text-blue-500"
          >
            Log in
          </Link>
        </p>
      </div>
    </section>
  );
};

export default RegisterPage;
