export default function Approach() {
  const steps = [
    {
      number: "01",
      title: "Listen",
      text: "We start with your concerns, your routine and what you hope to achieve.",
    },
    {
      number: "02",
      title: "Understand",
      text: "Your skin and goals are assessed before we discuss treatment options.",
    },
    {
      number: "03",
      title: "Recommend",
      text: "We explain what may be appropriate, including when doing less is the better choice.",
    },
  ];

  return (
    <section id="approach" className="px-6 py-24 lg:px-10 lg:py-32">
      <div className="mx-auto max-w-7xl">

        <div className="max-w-3xl">
          <p className="mb-5 text-xs uppercase tracking-[0.25em] text-[#857d73]">
            Our Approach
          </p>

          <h2 className="text-4xl leading-tight sm:text-5xl lg:text-6xl">
            You should understand the plan before you decide.
          </h2>
        </div>

        <div className="mt-20 grid border-t border-[#d8d2ca] md:grid-cols-3">
          {steps.map((step) => (
            <div
              key={step.number}
              className="border-b border-[#d8d2ca] py-10 md:border-b-0 md:border-r md:px-10 md:first:pl-0 md:last:border-r-0"
            >
              <span className="text-xs tracking-[0.2em] text-[#857d73]">
                {step.number}
              </span>

              <h3 className="mt-7 text-3xl">{step.title}</h3>

              <p className="mt-4 max-w-sm text-sm leading-7 text-[#69635c]">
                {step.text}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}