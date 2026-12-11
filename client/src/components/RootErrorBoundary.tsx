import { useEffect, useRef } from "react";
import {
  isRouteErrorResponse,
  Link,
  useLocation,
  useRouteError,
} from "react-router";
import { House, RotateCw, TriangleAlert } from "lucide-react";
import { NotFound } from "./NotFound";

interface ErrorDetails {
  status?: number;
  pageTitle: string;
  title: string;
  description: string;
  debug?: string;
}

const APP_NAME = "Contact Keeper";

const stringify = (value: unknown): string => {
  if (typeof value === "string") return value;
  try {
    return JSON.stringify(value, null, 2);
  } catch {
    return String(value);
  }
};

const getErrorDetails = (error: unknown): ErrorDetails => {
  if (isRouteErrorResponse(error)) {
    const debug = [
      `${error.status} ${error.statusText}`.trim(),
      error.data != null ? stringify(error.data) : "",
    ]
      .filter(Boolean)
      .join("\n\n");

    if (error.status === 401) {
      return {
        status: error.status,
        pageTitle: `Log in | ${APP_NAME}`,
        title: "You need to log in.",
        description: "Log in to your account to see this page.",
        debug,
      };
    }

    if (error.status === 403) {
      return {
        status: error.status,
        pageTitle: `Access denied | ${APP_NAME}`,
        title: "You don\u2019t have access to this page.",
        description:
          "Your account doesn\u2019t have permission to view this. Head back home and try something else.",
        debug,
      };
    }

    return {
      status: error.status,
      pageTitle: `Something went wrong | ${APP_NAME}`,
      title: "Something went wrong.",
      description:
        "We hit a problem loading this page. Try again, or head back home.",
      debug,
    };
  }

  const debug =
    error instanceof Error
      ? (error.stack ?? `${error.name}: ${error.message}`)
      : stringify(error);

  return {
    pageTitle: `Something went wrong | ${APP_NAME}`,
    title: "Something went wrong.",
    description:
      "An unexpected error stopped this page from loading. Your contacts are safe. Try again, or head back home.",
    debug,
  };
};

const RootErrorBoundary = () => {
  const error = useRouteError();
  const location = useLocation();
  const headingRef = useRef<HTMLHeadingElement>(null);

  const isNotFound = isRouteErrorResponse(error) && error.status === 404;

  useEffect(() => {
    if (isNotFound) return;

    if (import.meta.env.DEV) {
      console.error(error);
    }
    // else {
    //   // Can report unexpected root errors to client error tracker here.
    //   // Sentry, etc...
    // }

    headingRef.current?.focus();
  }, [error, isNotFound]);

  // Unmatched URLs surface as a 404 route response.
  if (isNotFound) {
    return <NotFound />;
  }

  const { status, pageTitle, title, description, debug } =
    getErrorDetails(error);
  const isUnauthorized = status === 401;
  const canRetry = status !== 401 && status !== 403;
  const loginTo = `${"/login"}?redirectTo=${encodeURIComponent(
    `${location.pathname}${location.search}`,
  )}`;

  return (
    <main
      aria-labelledby="error-title"
      className="relative isolate flex min-h-dvh items-center overflow-hidden bg-[#f5f8ff]"
    >
      <title>{pageTitle}</title>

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

      <div className="relative mx-auto w-full max-w-6xl px-5 py-16 text-center sm:px-8 sm:py-20">
        <span className="mx-auto grid size-14 place-items-center rounded-2xl bg-rose-50 text-rose-700 shadow-sm shadow-rose-100/60">
          <TriangleAlert
            aria-hidden="true"
            className="size-6"
            strokeWidth={1.9}
          />
        </span>

        <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white/80 px-3.5 py-2 text-[0.7rem] font-bold tracking-[0.12em] text-blue-700 uppercase shadow-sm shadow-blue-100/50">
          {status ? `Error ${status}` : "Unexpected error"}
        </div>

        <h1
          id="error-title"
          ref={headingRef}
          tabIndex={-1}
          className="mt-6 text-3xl leading-[1.08] font-bold tracking-[-0.055em] text-slate-950 focus:outline-none sm:text-5xl"
        >
          {title}
        </h1>
        <p className="mx-auto mt-5 max-w-md text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
          {description}
        </p>

        <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
          {isUnauthorized ? (
            <Link
              to={loginTo}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-[0_8px_20px_-8px_rgba(37,99,235,0.7)] transition-all hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-blue-700 motion-safe:hover:-translate-y-0.5"
            >
              Log in
            </Link>
          ) : canRetry ? (
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-[0_8px_20px_-8px_rgba(37,99,235,0.7)] transition-all hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-blue-700 motion-safe:hover:-translate-y-0.5"
            >
              <RotateCw aria-hidden="true" className="size-4" />
              Try again
            </button>
          ) : null}
          <Link
            to="/"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-slate-200 bg-white/80 px-6 py-3 text-sm font-semibold text-slate-700 transition-colors hover:border-blue-200 hover:bg-white hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-blue-600"
          >
            <House aria-hidden="true" className="size-4" />
            Back to home
          </Link>
        </div>

        {import.meta.env.DEV && debug ? (
          <details className="mt-10 overflow-hidden rounded-2xl border border-slate-200 bg-white text-left shadow-sm">
            <summary className="flex cursor-pointer flex-wrap items-center gap-x-3 gap-y-1 px-5 py-4 text-sm font-semibold text-slate-800 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-blue-600">
              Error details
              <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-semibold text-amber-800">
                Development only
              </span>
            </summary>
            <pre
              tabIndex={0}
              aria-label="Error message and stack trace"
              className="max-h-80 overflow-auto border-t border-slate-200 bg-slate-950 p-5 text-xs leading-6 whitespace-pre text-slate-100 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-blue-400"
            >
              <code>{debug}</code>
            </pre>
          </details>
        ) : null}
      </div>
    </main>
  );
};

export default RootErrorBoundary;
