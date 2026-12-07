import { useState } from "react";
import { Plus, Sparkles } from "lucide-react";
import { Button } from "@headlessui/react";
import type {
  Contact,
  ContactDraft,
  ContactSort,
  ListContactsParams,
} from "../contact.schemas";
import {
  DEFAULT_PAGE_SIZE,
  SEARCH_DEBOUNCE_MS,
  type TypeFilter,
} from "../contacts.constants";
import { useDebounce } from "../hooks/useDebounce";
import { useContacts } from "../hooks/useContacts";
import { useContactCounts } from "../hooks/useContactCounts";
import { useContactMutations } from "../hooks/useContactMutations";
import { Pagination } from "./Pagination";
import { ContactTable } from "./table/ContactTable";
import { ContactsToolbar } from "./ContactsToolbar";
import { ContactsMetrics } from "./ContactsMetrics";
import { ContactDetailsDialog } from "./dialogs/ContactDetailsDialog";
import { ContactEditorDialog } from "./dialogs/ContactEditorDialog";
import { ContactDeleteDialog } from "./dialogs/ContactDeleteDialog";
import { ContactsSkeleton } from "./ContactsSkeleton";

type DialogState =
  | { kind: "closed" }
  | { kind: "create" }
  | { kind: "edit"; contact: Contact }
  | { kind: "details"; contact: Contact }
  | { kind: "delete"; contact: Contact };

export const ContactManager = () => {
  const [searchInput, setSearchInput] = useState<string>("");
  const [typeFilter, setTypeFilter] = useState<TypeFilter>("all");
  const [sort, setSort] = useState<ContactSort>("name");
  const [page, setPage] = useState<number>(1);
  const [limit, setLimit] = useState<number>(DEFAULT_PAGE_SIZE);
  const [dialog, setDialog] = useState<DialogState>({ kind: "closed" });

  const debouncedSearch = useDebounce(searchInput.trim(), SEARCH_DEBOUNCE_MS);

  const queryParams: ListContactsParams = {
    page,
    limit,
    type: typeFilter === "all" ? undefined : typeFilter,
    search: debouncedSearch || undefined,
    sort,
  };

  const { data, isLoading, isFetching, isError, error, refetch } =
    useContacts(queryParams);
  const counts = useContactCounts();
  const { create, update, remove } = useContactMutations();

  const contacts = data?.contacts ?? [];
  const pagination = data?.pagination ?? {
    page,
    limit,
    total: 0,
    totalPages: 1,
  };

  const handleSearchChange = (value: string) => {
    setSearchInput(value);
    setPage(1);
  };

  const handleSortChange = (nextSort: ContactSort) => {
    setSort(nextSort);
    setPage(1);
  };

  const handleTypeFilterChange = (nextFilter: TypeFilter) => {
    setTypeFilter(nextFilter);
    setPage(1);
  };

  const handleResetFilters = () => {
    setSearchInput("");
    setTypeFilter("all");
    setSort("name");
    setPage(1);
  };

  const handleSaveContact = async (draft: ContactDraft) => {
    if (dialog.kind === "edit") {
      await update.mutateAsync({ id: dialog.contact.id, draft });
    } else {
      await create.mutateAsync(draft);
      setTypeFilter("all");
      setSearchInput("");
      setPage(1);
    }
  };

  const handleDeleteContact = async (contact: Contact) => {
    await remove.mutateAsync(contact.id);
    if (contacts.length === 1 && page > 1) {
      setPage((current) => current - 1);
    }
  };

  const editorKey =
    dialog.kind === "edit" ? `edit-${dialog.contact.id}` : "create-contact";

  return (
    <div className="mx-auto max-w-7xl px-4 pt-7 pb-12 sm:px-6 sm:pt-9 lg:px-8">
      <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
        <div>
          <p className="mb-2 flex items-center gap-1.5 text-xs font-semibold tracking-[0.13em] text-blue-600 uppercase">
            <Sparkles aria-hidden="true" className="size-3.5" />
            <span>Your address book</span>
          </p>
          <h1 className="text-3xl font-bold tracking-[-0.055em] text-slate-950 sm:text-[2.15rem]">
            Contacts
          </h1>
          <p className="mt-2 max-w-xl text-sm leading-6 text-slate-600 sm:text-[0.95rem]">
            Keep personal and professional connections organized and easy to
            reach.
          </p>
        </div>

        <Button
          type="button"
          onClick={() => setDialog({ kind: "create" })}
          className="inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 self-start rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-[0_8px_18px_-10px_rgba(37,99,235,0.75)] transition-all hover:-translate-y-0.5 hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 sm:self-auto"
        >
          <Plus aria-hidden="true" className="size-4" />
          <span>New contact</span>
        </Button>
      </div>

      <ContactsMetrics counts={counts} />

      <section
        aria-labelledby="contact-list-title"
        className="mt-7 overflow-hidden rounded-[1.35rem] border border-slate-200/90 bg-white shadow-[0_8px_30px_-24px_rgba(15,23,42,0.28)]"
      >
        <ContactsToolbar
          totalMatches={pagination.total}
          search={searchInput}
          sort={sort}
          typeFilter={typeFilter}
          counts={counts}
          onSearchChange={handleSearchChange}
          onSortChange={handleSortChange}
          onTypeFilterChange={handleTypeFilterChange}
        />

        {isError ? (
          <div className="px-6 py-14 text-center">
            <p className="text-sm font-semibold text-rose-700">
              {error instanceof Error
                ? error.message
                : "Failed to load contacts."}
            </p>
            <Button
              type="button"
              onClick={() => {
                refetch();
              }}
              className="mt-3 inline-flex min-h-9 cursor-pointer items-center justify-center rounded-lg border border-slate-200 bg-white px-3.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              Try again
            </Button>
          </div>
        ) : isLoading && !data ? (
          <ContactsSkeleton />
        ) : (
          <ContactTable
            contacts={contacts}
            isFetching={isFetching}
            onDetails={(contact) => setDialog({ kind: "details", contact })}
            onEdit={(contact) => setDialog({ kind: "edit", contact })}
            onDelete={(contact) => setDialog({ kind: "delete", contact })}
            onClearFilters={handleResetFilters}
          />
        )}

        <Pagination
          page={pagination.page}
          limit={pagination.limit}
          total={pagination.total}
          totalPages={pagination.totalPages}
          itemLabel="contacts"
          onPageChange={setPage}
          onLimitChange={(nextLimit) => {
            setLimit(nextLimit);
            setPage(1);
          }}
        />
      </section>

      <ContactDetailsDialog
        open={dialog.kind === "details"}
        contact={dialog.kind === "details" ? dialog.contact : null}
        onClose={() => setDialog({ kind: "closed" })}
        onEdit={(contact) => setDialog({ kind: "edit", contact })}
      />

      <ContactEditorDialog
        key={editorKey}
        open={dialog.kind === "create" || dialog.kind === "edit"}
        contact={dialog.kind === "edit" ? dialog.contact : undefined}
        onClose={() => setDialog({ kind: "closed" })}
        onSave={handleSaveContact}
      />

      <ContactDeleteDialog
        open={dialog.kind === "delete"}
        contact={dialog.kind === "delete" ? dialog.contact : null}
        onClose={() => setDialog({ kind: "closed" })}
        onConfirm={handleDeleteContact}
      />
    </div>
  );
};
