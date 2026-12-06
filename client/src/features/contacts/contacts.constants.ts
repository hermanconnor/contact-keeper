export const CONTACT_TYPES = ["personal", "professional"] as const;

export type ContactType = (typeof CONTACT_TYPES)[number];

export const CONTACT_TYPE_LABELS: Record<ContactType, string> = {
  personal: "Personal",
  professional: "Professional",
};

export type TypeFilter = "all" | ContactType;

export const TYPE_FILTERS: { value: TypeFilter; label: string }[] = [
  { value: "all", label: "All contacts" },
  { value: "personal", label: CONTACT_TYPE_LABELS.personal },
  { value: "professional", label: CONTACT_TYPE_LABELS.professional },
];

export const PAGE_SIZE_OPTIONS = [5, 10, 20] as const;
export const DEFAULT_PAGE_SIZE = 5;
export const SEARCH_DEBOUNCE_MS = 300;

const FALLBACK_TONE = "bg-blue-100 text-blue-700";

const contactTones = [
  "bg-sky-100 text-sky-700",
  "bg-violet-100 text-violet-700",
  "bg-amber-100 text-amber-700",
  "bg-rose-100 text-rose-700",
  "bg-emerald-100 text-emerald-700",
  "bg-indigo-100 text-indigo-700",
  FALLBACK_TONE,
];

/** Picks a stable avatar colour from the contact's id, so it never changes between visits. */
export function getContactTone(id: string): string {
  let hash = 0;

  for (let index = 0; index < id.length; index += 1) {
    hash = (hash * 31 + id.charCodeAt(index)) >>> 0;
  }

  return contactTones[hash % contactTones.length] ?? FALLBACK_TONE;
}
