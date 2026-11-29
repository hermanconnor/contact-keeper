import { Link } from "react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { TextField } from "../components/TextField";
import { loginSchema, type LoginFormValues } from "../auth.schemas";
import { useAuth } from "../hooks/useAuth";
import { applyApiError } from "@/lib/formErrors";

const LoginPage = () => {
  const { login } = useAuth();

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  const onSubmit = handleSubmit(async (values) => {
    try {
      await login(values);
    } catch (error) {
      applyApiError(error, setError, { fields: ["email", "password"] });
    }
  });

  return (
    <section className="grid min-h-screen place-items-center bg-slate-50 p-6">
      <div className="w-full max-w-sm">
        <h1 className="text-center text-2xl font-semibold text-slate-900">
          Welcome back
        </h1>
        <p className="mt-1 text-center text-sm text-slate-600">
          Log in to your account
        </p>

        <div className="mt-6 rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
          <form onSubmit={onSubmit} noValidate className="space-y-4">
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
              autoComplete="current-password"
              error={errors.password?.message}
              {...register("password")}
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
              {isSubmitting ? "Logging in…" : "Log in"}
            </button>
          </form>
        </div>

        <p className="mt-4 text-center text-sm text-slate-600">
          No account yet?{" "}
          <Link
            to="/register"
            className="font-medium text-blue-600 hover:text-blue-500"
          >
            Create one
          </Link>
        </p>
      </div>
    </section>
  );
};

export default LoginPage;
