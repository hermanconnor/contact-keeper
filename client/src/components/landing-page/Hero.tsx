import { ArrowRight } from "lucide-react";
import { Link } from "react-router";
import ContactPreview from "./ContactPreview";

const Hero = () => {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden bg-[#f5f8ff]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_80%_20%,rgba(191,219,254,0.5),transparent_36%),radial-gradient(ellipse_at_10%_80%,rgba(219,234,254,0.38),transparent_35%)]"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[0.92fr_1.08fr] lg:gap-12 lg:px-10 lg:py-[6.4rem]">
        <div className="max-w-148">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white/80 px-3.5 py-2 text-[0.7rem] font-bold tracking-[0.12em] text-blue-700 uppercase shadow-sm shadow-blue-100/50">
            <span className="size-1.5 rounded-full bg-blue-500" /> A calmer way
            to keep in touch
          </div>
          <h1
            id="hero-title"
            className="text-4xl leading-[1.04] font-bold tracking-[-0.065em] text-slate-950 sm:text-6xl lg:text-[3.75rem]"
          >
            Make room for{" "}
            <span className="text-blue-600">better connections</span>
          </h1>
          <p className="mt-6 max-w-124 text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
            Meet your new favorite place for people. Keep every contact, note,
            and little detail close, so reaching out feels easy.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link
              to="/register"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-[0_8px_20px_-8px_rgba(37,99,235,0.7)] transition-all hover:-translate-y-0.5 hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-blue-700"
            >
              Create your free account{" "}
              <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
            <Link
              to="/login"
              className="inline-flex min-h-12 items-center justify-center rounded-full border border-slate-200 bg-white/80 px-6 py-3 text-sm font-semibold text-slate-700 transition-colors hover:border-blue-200 hover:bg-white hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-blue-600"
            >
              I already have an account
            </Link>
          </div>
          <div className="mt-8 flex items-center gap-3 text-sm text-slate-500">
            <div aria-hidden="true" className="flex -space-x-2">
              <span className="grid size-8 place-items-center rounded-full border-2 border-[#f5f8ff] bg-amber-100 text-[10px] font-bold text-amber-700">
                J
              </span>
              <span className="grid size-8 place-items-center rounded-full border-2 border-[#f5f8ff] bg-violet-100 text-[10px] font-bold text-violet-700">
                A
              </span>
              <span className="grid size-8 place-items-center rounded-full border-2 border-[#f5f8ff] bg-emerald-100 text-[10px] font-bold text-emerald-700">
                M
              </span>
              <span className="grid size-8 place-items-center rounded-full border-2 border-[#f5f8ff] bg-blue-100 text-[10px] font-bold text-blue-700">
                +
              </span>
            </div>
            <span>
              <strong className="font-semibold text-slate-700">
                Your people, remembered.
              </strong>{" "}
              Your day, a little easier.
            </span>
          </div>
        </div>

        <ContactPreview />
      </div>
    </section>
  );
};
export default Hero;
