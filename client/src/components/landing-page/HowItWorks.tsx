interface Step {
  number: string;
  title: string;
  description: string;
}

const steps = [
  {
    number: "01",
    title: "Bring your people together",
    description: "Start with the contacts you want to keep close.",
  },
  {
    number: "02",
    title: "Add the details that matter",
    description: "Keep a note, a tag, or a date that helps you remember.",
  },
  {
    number: "03",
    title: "Reach out when it feels right",
    description:
      "Find the right person and make staying in touch a little easier.",
  },
] satisfies Step[];

const HowItWorks = () => {
  return (
    <section
      id="how-it-works"
      aria-labelledby="steps-title"
      className="scroll-mt-8 border-y border-slate-100 bg-[#f8faff] px-5 py-20 sm:px-8 sm:py-24 lg:px-10"
    >
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start lg:gap-20">
        <div className="max-w-md">
          <p className="text-xs font-bold tracking-[0.16em] text-blue-600 uppercase">
            Simple by nature
          </p>
          <h2
            id="steps-title"
            className="mt-4 text-3xl leading-tight font-bold tracking-[-0.055em] text-slate-950 sm:text-4xl"
          >
            A little structure.
            <br />A lot more connection.
          </h2>
          <p className="mt-4 text-base leading-7 text-slate-600">
            No complicated setup. Just a useful space for the people you want to
            remember.
          </p>
        </div>

        <ol className="divide-y divide-slate-200/80">
          {steps.map((step) => (
            <li
              key={step.number}
              className="grid gap-3 py-5 first:pt-0 last:pb-0 sm:grid-cols-[3.5rem_1fr] sm:gap-5 sm:py-6"
            >
              <span className="text-sm font-bold tracking-wide text-blue-600">
                {step.number}
              </span>
              <div>
                <h3 className="text-base font-bold tracking-[-0.02em] text-slate-900">
                  {step.title}
                </h3>
                <p className="mt-1.5 text-sm leading-6 text-slate-600">
                  {step.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default HowItWorks;
