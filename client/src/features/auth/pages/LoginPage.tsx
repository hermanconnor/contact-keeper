import { useState } from "react";
import { Link } from "react-router";
import { ArrowRight, Mail } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { TextField } from "../../../components/TextField";
import { loginSchema, type LoginFormValues } from "../auth.schemas";
import { useAuth } from "../hooks/useAuth";
import { applyApiError } from "@/lib/formErrors";
import AuthAside from "../components/AuthAside";
import { PasswordField } from "../../../components/PasswordField";
import { Brand } from "@/components/Brand";
import { LOGIN_META } from "@/config/seo";
import { Button } from "@headlessui/react";

const LoginPage = () => {
  const [passwordVisible, setPasswordVisible] = useState(false);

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
    <>
      <title>{LOGIN_META.title}</title>
      <meta name="description" content={LOGIN_META.description} />
      <meta property="og:title" content={LOGIN_META.title} />
      <meta property="og:description" content={LOGIN_META.description} />

      <div className="sm:py-10' flex min-h-screen items-center justify-center bg-[#f5f8ff] px-4 py-6 text-slate-900 sm:px-6">
        <section
          aria-labelledby="auth-title"
          className="grid w-full max-w-272 overflow-hidden rounded-[1.75rem] border border-slate-200/90 bg-white shadow-[0_28px_90px_-42px_rgba(23,59,119,0.28)] min-[900px]:grid-cols-[1.04fr_0.96fr] lg:min-h-168 lg:rounded-4xl"
        >
          <div className="flex flex-col px-5 py-7 sm:px-10 sm:py-10 xl:px-14 xl:py-12">
            <Brand />

            <div className="mx-auto mt-9 w-full max-w-100 sm:mt-12">
              <p className="text-xs font-bold tracking-[0.15em] text-blue-600 uppercase">
                Welcome back
              </p>

              <h1
                id="auth-title"
                className="mt-2 text-[1.8rem] leading-tight font-bold tracking-[-0.055em] text-slate-950 sm:text-[2.1rem]"
              >
                Log in to your account
              </h1>

              <p className="mt-2 text-sm leading-6 text-slate-600">
                Pick up right where your people are.
              </p>

              <form onSubmit={onSubmit} className="mt-7 flex flex-col gap-4">
                <TextField
                  label="Email address"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  startIcon={<Mail className="size-4" />}
                  error={errors.email?.message}
                  {...register("email")}
                />

                <PasswordField
                  label="Password"
                  autoComplete="new-password"
                  visible={passwordVisible}
                  onToggle={() => setPasswordVisible((v) => !v)}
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

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="mt-1 inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-[0_8px_20px_-8px_rgba(37,99,235,0.7)] transition hover:-translate-y-0.5 hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-blue-700 disabled:opacity-60"
                >
                  {isSubmitting ? "Logging in…" : "Log in"}
                  <ArrowRight aria-hidden="true" className="size-4" />
                </Button>
              </form>

              <p className="mt-6 text-center text-sm text-slate-600">
                New to Contact Keeper?{" "}
                <Link
                  to="/register"
                  className="rounded-sm font-semibold text-blue-700 underline decoration-blue-200 underline-offset-4 transition hover:text-blue-800 hover:decoration-blue-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                >
                  Create an account
                </Link>
              </p>
            </div>
          </div>
          <AuthAside mode="register" />
        </section>
      </div>
    </>
  );
};

export default LoginPage;
