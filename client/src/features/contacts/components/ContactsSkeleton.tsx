interface BoneProps {
  className?: string;
}

/**single placeholder block. Hidden from assistive tech. */
const Bone = ({ className = "" }: BoneProps) => (
  <span
    aria-hidden="true"
    className={`block rounded-md bg-slate-200/80 motion-safe:animate-pulse ${className}`}
  />
);

const ROW_COUNT = 5; // matches the default page size

const rows = [
  { name: "w-28", email: "w-44", phone: "w-32", badge: "w-16" },
  { name: "w-24", email: "w-40", phone: "w-32", badge: "w-14" },
  { name: "w-32", email: "w-48", phone: "w-28", badge: "w-16" },
  { name: "w-26", email: "w-40", phone: "w-32", badge: "w-14" },
  { name: "w-28", email: "w-44", phone: "w-28", badge: "w-16" },
].slice(0, ROW_COUNT);

const columnHeadings = ["Contact", "Email", "Phone", "Type"];
const filterWidths = ["w-28", "w-24", "w-20", "w-20", "w-22"];

const MetricCardSkeleton = () => (
  <div
    aria-hidden="true"
    className="flex min-w-0 items-center gap-3 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-[0_2px_8px_-6px_rgba(15,23,42,0.2)] sm:gap-3.5"
  >
    <Bone className="size-10 shrink-0 rounded-xl" />
    <div className="min-w-0 flex-1">
      <div className="flex h-4 items-center">
        <Bone className="h-3 w-16" />
      </div>
      <div className="mt-0.5 flex h-7 items-center gap-2">
        <Bone className="h-5 w-8" />
        <Bone className="hidden h-3 w-20 sm:block" />
      </div>
    </div>
  </div>
);

export const ContactsSkeleton = () => {
  return (
    <div
      aria-busy="true"
      aria-labelledby="contacts-skeleton-title"
      className="mx-auto max-w-7xl px-4 pt-7 pb-12 sm:px-6 sm:pt-9 lg:px-8"
    >
      <p role="status" className="sr-only">
        Loading contacts…
      </p>

      {/* Page heading: static copy renders immediately */}
      <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
        <div>
          <div className="mb-2 flex h-4 items-center">
            <Bone className="h-3 w-32" />
          </div>
          <h1
            id="contacts-skeleton-title"
            className="text-3xl font-bold tracking-[-0.055em] text-slate-950 sm:text-[2.15rem]"
          >
            Contacts
          </h1>
          <p className="mt-2 max-w-xl text-sm leading-6 text-slate-600 sm:text-[0.95rem]">
            Keep the people who matter close, and the details you need right at
            hand.
          </p>
        </div>
        <Bone className="h-11 w-36 self-start rounded-xl sm:self-auto" />
      </div>

      {/* Metrics */}
      <div className="mt-7 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4">
        {Array.from({ length: 4 }, (_, index) => (
          <MetricCardSkeleton key={index} />
        ))}
      </div>

      {/* List card */}
      <section
        aria-label="Contact list loading"
        className="mt-7 overflow-hidden rounded-[1.35rem] border border-slate-200/90 bg-white shadow-[0_8px_30px_-24px_rgba(15,23,42,0.28)]"
      >
        <div className="border-b border-slate-100 px-4 py-4 sm:px-5 sm:pt-5">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-base font-bold tracking-tight text-slate-900">
                All your people
              </h2>
              <div className="mt-1 flex h-4 items-center">
                <Bone className="h-3 w-40" />
              </div>
            </div>
            <div aria-hidden="true" className="flex w-full gap-2 sm:w-auto">
              <Bone className="h-10 min-w-0 flex-1 rounded-xl sm:w-64 sm:flex-none" />
              <Bone className="size-10 shrink-0 rounded-xl sm:w-30" />
              <Bone className="size-10 shrink-0 rounded-xl" />
            </div>
          </div>
          <div
            aria-hidden="true"
            className="mt-4 flex items-center gap-2 overflow-hidden pb-0.5"
          >
            {filterWidths.map((width, index) => (
              <Bone
                key={index}
                className={`h-8 shrink-0 rounded-lg ${width}`}
              />
            ))}
          </div>
        </div>

        {/* Desktop table */}
        <div aria-hidden="true" className="hidden overflow-x-auto sm:block">
          <table className="w-full min-w-195 border-collapse text-left">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/70">
                {columnHeadings.map((heading, index) => (
                  <th
                    key={heading}
                    scope="col"
                    className={`py-3.5 text-[11px] font-semibold tracking-[0.11em] text-slate-500 uppercase ${index === 0 ? "px-5" : "px-4"}`}
                  >
                    {heading}
                  </th>
                ))}
                <th scope="col" className="px-4 py-3.5" />
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {rows.map((row, index) => (
                <tr key={index}>
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-3">
                      <Bone className="size-10 shrink-0 rounded-full" />
                      <Bone className={`h-3.5 ${row.name}`} />
                    </div>
                  </td>
                  <td className="px-4 py-3.5">
                    <Bone className={`h-3.5 ${row.email}`} />
                  </td>
                  <td className="px-4 py-3.5">
                    <Bone className={`h-3.5 ${row.phone}`} />
                  </td>
                  <td className="px-4 py-3.5">
                    <Bone className={`h-6 rounded-full ${row.badge}`} />
                  </td>
                  <td className="px-4 py-2.5">
                    <Bone className="ml-auto h-8 w-24 rounded-lg" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile list */}
        <ul aria-hidden="true" className="divide-y divide-slate-100 sm:hidden">
          {rows.map((row, index) => (
            <li key={index} className="px-4 py-4">
              <div className="flex items-start gap-3">
                <Bone className="size-11 shrink-0 rounded-full" />
                <div className="min-w-0 flex-1">
                  <Bone className={`h-4 ${row.name}`} />
                  <Bone className={`mt-2 h-3 max-w-full ${row.email}`} />
                  <Bone className={`mt-2 h-3 ${row.phone}`} />
                  <Bone className={`mt-2.5 h-6 rounded-full ${row.badge}`} />
                </div>
                <Bone className="size-9 shrink-0 rounded-lg" />
              </div>
            </li>
          ))}
        </ul>

        {/* Footer */}
        <div
          aria-hidden="true"
          className="flex flex-col gap-4 border-t border-slate-100 px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-5"
        >
          <div className="space-y-2">
            <Bone className="h-3 w-48" />
            <Bone className="h-3 w-40" />
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3 sm:justify-end">
            <Bone className="h-9 w-36 rounded-lg" />
            <div className="flex items-center gap-1">
              {Array.from({ length: 3 }, (_, index) => (
                <Bone key={index} className="size-9 rounded-lg" />
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
