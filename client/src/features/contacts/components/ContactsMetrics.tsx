import { BriefcaseBusiness, UsersRound } from "lucide-react";
import type { ContactCounts } from "../contact.schemas";
import { MetricCard } from "./MetricCard";

interface Props {
  counts: ContactCounts | null;
}

export const ContactsMetrics = ({ counts }: Props) => {
  return (
    <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
      <MetricCard
        icon={UsersRound}
        label="All contacts"
        value={counts?.all ?? null}
        note="total saved"
        tint="bg-blue-50 text-blue-600"
      />
      <MetricCard
        icon={UsersRound}
        label="Personal"
        value={counts?.personal ?? null}
        note="personal circle"
        tint="bg-emerald-50 text-emerald-600"
      />
      <MetricCard
        icon={BriefcaseBusiness}
        label="Professional"
        value={counts?.professional ?? null}
        note="work & clients"
        tint="bg-indigo-50 text-indigo-600"
      />
    </div>
  );
};
