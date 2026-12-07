import { Button, Select } from "@headlessui/react";
import { PAGE_SIZE_OPTIONS } from "../contacts.constants";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface Props {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  itemLabel?: string;
  onPageChange: (page: number) => void;
  onLimitChange: (limit: number) => void;
}

export const Pagination = ({
  page,
  limit,
  total,
  totalPages,
  itemLabel = "items",
  onPageChange,
  onLimitChange,
}: Props) => {
  const safeTotalPages = Math.max(1, totalPages);
  const currentPage = Math.min(Math.max(1, page), safeTotalPages);
  const firstVisible = total === 0 ? 0 : (currentPage - 1) * limit + 1;
  const lastVisible = Math.min(currentPage * limit, total);

  return (
    <div className="flex flex-col gap-4 border-t border-slate-100 px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-5">
      <p className="text-xs font-medium text-slate-600">
        Showing {firstVisible}–{lastVisible} of {total} {itemLabel}
      </p>

      <div className="flex flex-wrap items-center justify-between gap-3 sm:justify-end">
        <label
          htmlFor="contact-page-size"
          className="flex items-center gap-2 text-xs text-slate-500"
        >
          <span>Rows per page</span>
          <Select
            id="contact-page-size"
            value={limit}
            onChange={(event) => onLimitChange(Number(event.target.value))}
            className="h-9 cursor-pointer rounded-lg border border-slate-200 bg-white px-2.5 text-xs font-medium text-slate-700 outline-none focus:border-blue-300 focus:ring-4 focus:ring-blue-100"
          >
            {PAGE_SIZE_OPTIONS.map((size) => (
              <option key={size} value={size}>
                {size}
              </option>
            ))}
          </Select>
        </label>

        <nav aria-label="Pagination" className="flex items-center gap-1">
          <Button
            type="button"
            onClick={() => onPageChange(Math.max(currentPage - 1, 1))}
            disabled={currentPage <= 1}
            aria-label="Previous page"
            className="grid size-9 cursor-pointer place-items-center rounded-lg border border-slate-200 bg-white text-slate-600 transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronLeft aria-hidden="true" className="size-4" />
          </Button>

          {Array.from({ length: safeTotalPages }, (_, index) => index + 1).map(
            (pageNumber) => (
              <Button
                key={pageNumber}
                type="button"
                onClick={() => onPageChange(pageNumber)}
                aria-label={`Page ${pageNumber}`}
                aria-current={currentPage === pageNumber ? "page" : undefined}
                className={cn(
                  "grid size-9 cursor-pointer place-items-center rounded-lg border text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600",
                  currentPage === pageNumber
                    ? "border-blue-600 bg-blue-600 text-white"
                    : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50",
                )}
              >
                {pageNumber}
              </Button>
            ),
          )}

          <Button
            type="button"
            onClick={() =>
              onPageChange(Math.min(currentPage + 1, safeTotalPages))
            }
            disabled={currentPage >= safeTotalPages}
            aria-label="Next page"
            className="grid size-9 cursor-pointer place-items-center rounded-lg border border-slate-200 bg-white text-slate-600 transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronRight aria-hidden="true" className="size-4" />
          </Button>

          <span className="sr-only" aria-live="polite">
            Page {currentPage} of {safeTotalPages}
          </span>
        </nav>
      </div>
    </div>
  );
};
