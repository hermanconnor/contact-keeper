import { Button, Select } from "@headlessui/react";
import { ArrowDownUp, Search } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  TYPE_FILTERS,
  type ContactType,
  type TypeFilter,
} from "../contacts.constants";
import type { ContactCounts, ContactSort } from "../contact.schemas";

const SORT_OPTIONS: { value: ContactSort; label: string }[] = [
  { value: "name", label: "Name (A–Z)" },
  { value: "-name", label: "Name (Z–A)" },
  { value: "-createdAt", label: "Newest first" },
  { value: "createdAt", label: "Oldest first" },
];

interface Props {
  totalMatches: number;
  search: string;
  sort: ContactSort;
  typeFilter: TypeFilter;
  counts: ContactCounts | null;
  onSearchChange: (value: string) => void;
  onSortChange: (sort: ContactSort) => void;
  onTypeFilterChange: (filter: TypeFilter) => void;
}

export const ContactsToolbar = ({
  totalMatches,
  search,
  sort,
  typeFilter,
  counts,
  onSearchChange,
  onSortChange,
  onTypeFilterChange,
}: Props) => {
  const getTabCount = (filterValue: TypeFilter): number | null => {
    if (!counts) return null;
    if (filterValue === "all") return counts.all;

    return counts[filterValue as ContactType];
  };

  return (
    <div className="border-b border-slate-100 px-4 py-4 sm:px-5 sm:pt-5">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2
            id="contact-list-title"
            className="text-base font-bold tracking-tight text-slate-900"
          >
            All your contacts
          </h2>
          <p className="mt-1 text-xs text-slate-500" aria-live="polite">
            {totalMatches} matching{" "}
            {totalMatches === 1 ? "contact" : "contacts"}
          </p>
        </div>

        <div className="flex w-full flex-wrap items-center gap-2 sm:w-auto">
          <label className="relative min-w-0 flex-1 sm:w-64 sm:flex-none">
            <span className="sr-only">Search contacts</span>
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-slate-400"
            />
            <input
              type="search"
              value={search}
              onChange={(event) => onSearchChange(event.target.value)}
              placeholder="Search contacts"
              className="h-10 w-full rounded-xl border border-slate-200 bg-white pr-3 pl-9 text-sm text-slate-800 transition-shadow outline-none placeholder:text-slate-400 focus:border-blue-300 focus:ring-4 focus:ring-blue-100"
            />
          </label>

          <div className="relative flex items-center">
            <ArrowDownUp
              aria-hidden="true"
              className="pointer-events-none absolute left-3 size-4 text-slate-400"
            />
            <Select
              value={sort}
              onChange={(event) =>
                onSortChange(event.target.value as ContactSort)
              }
              aria-label="Sort contacts"
              className="h-10 cursor-pointer rounded-xl border border-slate-200 bg-white pr-8 pl-9 text-xs font-semibold text-slate-700 transition-shadow outline-none focus:border-blue-300 focus:ring-4 focus:ring-blue-100"
            >
              {SORT_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </Select>
          </div>
        </div>
      </div>

      <div
        className="mt-4 flex items-center gap-2 overflow-x-auto pb-0.5"
        role="group"
        aria-label="Filter contacts by type"
      >
        {TYPE_FILTERS.map((filter) => {
          const isSelected = typeFilter === filter.value;
          const tabCount = getTabCount(filter.value);

          return (
            <Button
              key={filter.value}
              type="button"
              onClick={() => onTypeFilterChange(filter.value)}
              aria-pressed={isSelected}
              className={cn(
                "inline-flex min-h-8 shrink-0 cursor-pointer items-center gap-1.5 rounded-lg px-3 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600",
                isSelected
                  ? "bg-blue-50 text-blue-700"
                  : "text-slate-500 hover:bg-slate-50 hover:text-slate-800",
              )}
            >
              <span>{filter.label}</span>
              {tabCount !== null && (
                <span
                  className={cn(
                    "text-[10px]",
                    isSelected ? "text-blue-500" : "text-slate-400",
                  )}
                >
                  {tabCount}
                </span>
              )}
            </Button>
          );
        })}
      </div>
    </div>
  );
};
