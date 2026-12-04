import { useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router";
import { ArrowLeft, House, SearchX } from "lucide-react";

export const canGoBackInApp = (): boolean => {
  const state = window.history.state as { idx?: unknown } | null;
  return typeof state?.idx === "number" && state.idx > 0;
};

export const NotFound = () => {
  const navigate = useNavigate();
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    headingRef.current?.focus();
  }, []);

  const handleGoBack = () => {
    if (canGoBackInApp()) {
      navigate(-1);
    } else {
      navigate("/", { replace: true });
    }
  };

  return (
    <main
      aria-labelledby="not-found-title"
      className="relative isolate flex min-h-dvh items-center overflow-hidden bg-[#f5f8ff]"
    >
      <title>Page not found | Contact Keeper</title>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_80%_20%,rgba(191,219,254,0.5),transparent_36%),radial-gradient(ellipse_at_10%_80%,rgba(219,234,254,0.38),transparent_35%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 -right-20 size-80 rounded-full border border-blue-200/60"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-16 -right-5 size-52 rounded-full border border-blue-200/60"
      />

      <div className="relative mx-auto w-full max-w-2xl px-5 py-16 text-center sm:px-8 sm:py-20">
        <p
          aria-hidden="true"
          className="text-[6.5rem] leading-none font-bold tracking-[-0.065em] text-blue-200 select-none sm:text-[9rem]"
        >
          404
        </p>

        <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white/80 px-3.5 py-2 text-[0.7rem] font-bold tracking-[0.12em] text-blue-700 uppercase shadow-sm shadow-blue-100/50">
          <SearchX aria-hidden="true" className="size-3.5" />
          Page not found
        </div>

        <h1
          id="not-found-title"
          ref={headingRef}
          tabIndex={-1}
          className="mt-6 text-3xl leading-[1.08] font-bold tracking-[-0.055em] text-slate-950 focus:outline-none sm:text-5xl"
        >
          We couldn&rsquo;t find that page.
        </h1>
        <p className="mx-auto mt-5 max-w-md text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
          The link may be broken, or the page may have moved. Head back home and
          pick up where you left off.
        </p>

        <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
          <Link
            to="/"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-[0_8px_20px_-8px_rgba(37,99,235,0.7)] transition-all hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-blue-700 motion-safe:hover:-translate-y-0.5"
          >
            <House aria-hidden="true" className="size-4" />
            Back to home
          </Link>
          <button
            type="button"
            onClick={handleGoBack}
            className="inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-full border border-slate-200 bg-white/80 px-6 py-3 text-sm font-semibold text-slate-700 transition-colors hover:border-blue-200 hover:bg-white hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-blue-600"
          >
            <ArrowLeft aria-hidden="true" className="size-4" />
            Go back
          </button>
        </div>
      </div>
    </main>
  );
};
