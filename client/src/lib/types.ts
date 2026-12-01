interface Contact {
  initials: string;
  name: string;
  detail: string;
  color: string;
}

export const sampleContacts = [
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

export type AuthMode = "login" | "register";
