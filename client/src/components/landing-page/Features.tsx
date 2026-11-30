import {
  CalendarDays,
  Check,
  ContactRound,
  Tags,
  type LucideIcon,
} from "lucide-react";

interface Feature {
  icon: LucideIcon;
  title: string;
  description: string;
  detail: string;
}

const features = [
  {
    icon: ContactRound,
    title: "Everything in one place",
    description:
      "Keep the names, numbers, and little details you need together, so nobody gets lost in the scroll.",
    detail: "One tidy address book",
  },
  {
    icon: Tags,
    title: "Find your people, fast",
    description:
      "Use simple tags and search to get to the right person without hunting through old threads.",
    detail: "Search that feels effortless",
  },
  {
    icon: CalendarDays,
    title: "Remember the moments",
    description:
      "Keep important dates and notes close by, so reaching out feels natural and right on time.",
    detail: "Thoughtful follow-ups",
  },
] satisfies Feature[];

const Features = () => {
  return (
    <section
      id="features"
      aria-labelledby="features-title"
      className="scroll-mt-8 bg-white px-5 py-20 sm:px-8 sm:py-24 lg:px-10"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold tracking-[0.16em] text-blue-600 uppercase">
            The little things matter
          </p>
          <h2
            id="features-title"
            className="mt-4 text-3xl font-bold tracking-[-0.055em] text-slate-950 sm:text-4xl"
          >
            A better place for your people.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-slate-600">
            Less searching, more remembering. Contact Keeper helps the details
            stay close to the people who matter.
          </p>
        </div>
        <div className="mt-12 grid gap-4 md:grid-cols-3 md:gap-5">
          {features.map(({ icon: Icon, title, description, detail }, index) => (
            <article
              key={title}
              className="group rounded-3xl border border-slate-200/80 bg-white p-6 transition-all hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_18px_45px_-30px_rgba(37,99,235,0.32)] sm:p-7"
            >
              <span
                className={`grid size-12 place-items-center rounded-2xl ${index === 1 ? "bg-indigo-50 text-indigo-600" : "bg-blue-50 text-blue-600"}`}
              >
                <Icon
                  aria-hidden="true"
                  className="size-[1.35rem]"
                  strokeWidth={1.9}
                />
              </span>
              <h3 className="mt-6 text-lg font-bold tracking-[-0.03em] text-slate-900">
                {title}
              </h3>
              <p className="mt-2.5 min-h-18 text-sm leading-6 text-slate-600">
                {description}
              </p>
              <p className="mt-5 flex items-center gap-2 border-t border-slate-100 pt-4 text-xs font-semibold text-blue-700">
                <Check aria-hidden="true" className="size-4" /> {detail}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
