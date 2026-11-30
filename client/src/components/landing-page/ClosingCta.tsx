import { Link } from "react-router";
import { ArrowRight, ShieldCheck } from "lucide-react";

const ClosingCta = () => {
  return (
    <section
      aria-labelledby="closing-title"
      className="px-5 py-16 sm:px-8 sm:py-20 lg:px-10"
    >
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-4xl bg-blue-700 px-6 py-12 text-center shadow-[0_24px_60px_-30px_rgba(29,78,216,0.55)] sm:px-12 sm:py-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 -right-20 size-80 rounded-full border border-white/10"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-16 -right-5 size-52 rounded-full border border-white/10"
        />
        <div className="relative mx-auto max-w-2xl">
          <span className="mx-auto grid size-12 place-items-center rounded-2xl bg-white/15 text-white">
            <ShieldCheck aria-hidden="true" className="size-6" />
          </span>
          <h2
            id="closing-title"
            className="mt-5 text-3xl font-bold tracking-tighter text-white sm:text-4xl"
          >
            Make staying in touch feel easy.
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-sm leading-6 text-blue-100 sm:text-base sm:leading-7">
            Create a home for your contacts today. It only takes a moment to get
            started.
          </p>
          <Link
            to="/register"
            className="mt-7 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-blue-700 transition-all hover:-translate-y-0.5 hover:bg-blue-50 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            Get started for free{" "}
            <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
          <p className="mt-4 text-xs text-blue-100">
            Already have an account?{" "}
            <Link
              to="/login"
              className="font-semibold text-white underline decoration-white/50 underline-offset-4 hover:decoration-white focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Log in
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
};

export default ClosingCta;
