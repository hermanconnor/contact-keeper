import { Check } from "lucide-react";
import { sampleContacts, type AuthMode } from "@/lib/types";

const AuthAside = ({ mode }: { mode: AuthMode }) => {
  return (
    <aside className="relative hidden overflow-hidden bg-[#eef4ff] px-9 py-10 min-[900px]:flex min-[900px]:flex-col min-[900px]:justify-between xl:px-12 xl:py-12">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 size-80 rounded-full bg-blue-200/60 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 -left-20 size-72 rounded-full bg-indigo-200/50 blur-3xl"
      />
      <div className="relative">
        <p className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white/75 px-3 py-1.5 text-[11px] font-bold tracking-[0.12em] text-blue-700 uppercase">
          <span className="size-1.5 rounded-full bg-blue-500" /> A calmer way to
          keep in touch
        </p>
        <h2 className="mt-6 max-w-md text-[2.35rem] leading-[1.06] font-bold tracking-[-0.06em] text-slate-950 xl:text-[2.8rem]">
          {mode === "register" ? (
            <>
              Make room for{" "}
              <span className="text-blue-600">better connections.</span>
            </>
          ) : (
            <>
              Good to have you <span className="text-blue-600">back.</span>
            </>
          )}
        </h2>
        <p className="mt-4 max-w-sm text-sm leading-6 text-slate-600">
          Keep names, notes, and the little details that make reaching out feel
          more like you.
        </p>
      </div>

      <div className="relative mt-10 rounded-3xl border border-white/90 bg-white/90 p-4 shadow-[0_20px_55px_-32px_rgba(37,99,235,0.38)] xl:p-5">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div>
            <p className="text-sm font-bold tracking-tight text-slate-900">
              Your people
            </p>
            <p className="mt-0.5 text-xs text-slate-500">
              All together, at a glance
            </p>
          </div>
          <span className="rounded-full bg-blue-50 px-2.5 py-1 text-[11px] font-semibold text-blue-700">
            24 people
          </span>
        </div>
        <div className="mt-3 flex flex-col gap-2">
          {sampleContacts.map((contact) => (
            <div
              key={contact.initials}
              className="flex items-center gap-3 rounded-xl border border-slate-100 bg-white px-3 py-2.5"
            >
              <span
                aria-hidden="true"
                className={`grid size-9 shrink-0 place-items-center rounded-full text-[10px] font-bold ${contact.color}`}
              >
                {contact.initials}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-xs font-semibold text-slate-800">
                  {contact.name}
                </span>
                <span className="mt-0.5 block truncate text-[11px] text-slate-500">
                  {contact.detail}
                </span>
              </span>
              <Check
                aria-hidden="true"
                className="size-4 shrink-0 text-emerald-500"
              />
            </div>
          ))}
        </div>
      </div>
      <p className="relative mt-6 text-xs font-medium text-slate-500">
        Your circle, neatly kept.
      </p>
    </aside>
  );
};

export default AuthAside;
