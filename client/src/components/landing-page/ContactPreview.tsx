import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Plus,
  Search,
  UsersRound,
} from "lucide-react";

interface Contact {
  initials: string;
  name: string;
  detail: string;
  color: string;
}

const contacts = [
  {
    initials: "JM",
    name: "Jamie Morgan",
    detail: "Design friend · New York",
    color: "bg-sky-100 text-sky-700",
  },
  {
    initials: "AK",
    name: "Alex Kim",
    detail: "Work · San Francisco",
    color: "bg-violet-100 text-violet-700",
  },
  {
    initials: "RP",
    name: "Riley Parker",
    detail: "Family · Portland",
    color: "bg-amber-100 text-amber-700",
  },
] satisfies Contact[];

const ContactPreview = () => {
  return (
    <div
      aria-hidden="true"
      className="relative mx-auto w-full max-w-136 lg:mr-0 lg:ml-auto"
    >
      <div className="absolute -top-7 -right-5 size-24 rounded-full bg-blue-200/50 blur-2xl sm:-top-10 sm:-right-10 sm:size-36" />

      <div className="absolute -bottom-8 -left-8 size-28 rounded-full bg-indigo-200/60 blur-3xl" />

      <div className="relative rounded-[1.65rem] border border-slate-200/90 bg-white p-3 shadow-[0_24px_70px_-30px_rgba(23,59,119,0.32)] sm:rounded-4xl sm:p-4">
        <div className="overflow-hidden rounded-[1.15rem] border border-slate-100 bg-[#f9fbff] sm:rounded-[1.45rem]">
          <div className="flex items-center justify-between border-b border-slate-100 bg-white px-4 py-4 sm:px-6 sm:py-5">
            <div className="flex items-center gap-3">
              <div className="grid size-10 place-items-center rounded-2xl bg-blue-50 text-blue-600">
                <UsersRound className="size-5" />
              </div>
              <div>
                <p className="text-sm font-bold tracking-tight text-slate-900">
                  Your people
                </p>
                <p className="mt-0.5 text-xs text-slate-500">
                  All together, at a glance
                </p>
              </div>
            </div>
            <div className="grid size-9 place-items-center rounded-full border border-slate-200 bg-white text-slate-400">
              <span className="size-2 rounded-full bg-emerald-400" />
            </div>
          </div>

          <div className="p-4 sm:p-6">
            <div className="mb-5 flex items-end justify-between gap-3">
              <div>
                <p className="text-xs font-semibold tracking-[0.12em] text-blue-600 uppercase">
                  Your address book
                </p>
                <p className="mt-1 text-2xl font-bold tracking-tighter text-slate-900 sm:text-[1.75rem]">
                  A little more connected.
                </p>
              </div>
              <span className="mb-1 rounded-full bg-blue-50 px-3 py-1.5 text-xs font-semibold whitespace-nowrap text-blue-700">
                24 people
              </span>
            </div>

            <div className="mb-4 flex h-11 items-center gap-2.5 rounded-xl border border-slate-200 bg-white px-3.5 text-sm text-slate-400 shadow-sm shadow-slate-100/60">
              <Search className="size-4 shrink-0" />
              <span>Search your contacts</span>
              <span className="ml-auto hidden rounded-md border border-slate-200 px-1.5 py-0.5 text-[10px] font-medium text-slate-400 sm:inline">
                ⌘ K
              </span>
            </div>

            <div className="space-y-2">
              {contacts.map((contact) => (
                <div
                  key={contact.initials}
                  className="flex items-center gap-3 rounded-xl border border-slate-100 bg-white px-3 py-3 shadow-[0_2px_8px_-5px_rgba(15,23,42,0.15)] sm:px-4"
                >
                  <span
                    className={`grid size-10 shrink-0 place-items-center rounded-full text-xs font-bold ${contact.color}`}
                  >
                    {contact.initials}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-semibold text-slate-800">
                      {contact.name}
                    </span>
                    <span className="mt-0.5 block truncate text-xs text-slate-500">
                      {contact.detail}
                    </span>
                  </span>
                  <ArrowUpRight className="size-4 shrink-0 text-slate-300" />
                </div>
              ))}
            </div>

            <div className="mt-4 flex items-center justify-between rounded-xl bg-blue-600 px-4 py-3.5 text-white shadow-lg shadow-blue-200/70">
              <span className="flex items-center gap-2 text-sm font-semibold">
                <Plus className="size-4" /> Add someone new
              </span>
              <ArrowRight className="size-4" />
            </div>
          </div>
        </div>
      </div>
      <div className="absolute -bottom-5 left-3 hidden items-center gap-3 rounded-2xl border border-slate-100 bg-white px-4 py-3 shadow-[0_14px_36px_-18px_rgba(23,59,119,0.3)] sm:flex lg:-left-12">
        <span className="grid size-9 place-items-center rounded-full bg-emerald-50 text-emerald-600">
          <Check className="size-4" strokeWidth={2.5} />
        </span>
        <span>
          <span className="block text-xs font-bold text-slate-800">
            Right where you need them
          </span>
          <span className="mt-0.5 block text-[11px] text-slate-500">
            Your circle, neatly kept
          </span>
        </span>
      </div>
    </div>
  );
};

export default ContactPreview;
