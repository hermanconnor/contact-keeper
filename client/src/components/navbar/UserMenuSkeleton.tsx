export const UserMenuSkeleton = () => {
  return (
    <div className="h-[45.6px] w-[164.85px] rounded-full bg-slate-50/70 motion-safe:animate-pulse">
      <div
        role="status"
        aria-busy="true"
        className="flex items-center gap-2 rounded-full border border-transparent py-1 pr-2 pl-1"
      >
        <span className="sr-only">Loading account menu…</span>

        {/* Avatar */}
        <span
          aria-hidden="true"
          className="block size-9 rounded-full bg-slate-200/80 motion-safe:animate-pulse"
        />
        {/* Name */}
        <span
          aria-hidden="true"
          className="hidden h-3.5 w-24 rounded-md bg-slate-200/80 motion-safe:animate-pulse sm:block"
        />
        {/* Chevron */}
        <span
          aria-hidden="true"
          className="hidden size-4 rounded-sm bg-slate-200/80 motion-safe:animate-pulse sm:block"
        />
      </div>
    </div>
  );
};
