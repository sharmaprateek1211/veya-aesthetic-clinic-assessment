export default function Process() {
  const steps = [
    {
      number: "01",
      title: "Tell us what's on your mind",
      text: "Share what you would like help understanding during your consultation.",
    },
    {
      number: "02",
      title: "Have a calm conversation",
      text: "Talk through your concerns and questions with our aesthetic team.",
    },
    {
      number: "03",
      title: "Understand your options",
      text: "If appropriate, we can discuss possible next steps. The choice is always yours.",
    },
  ];

  return (
    <section
      id="process"
      className="bg-[#282522] px-6 py-24 text-[#f7f5f1] lg:px-10 lg:py-32"
    >
      <div className="mx-auto max-w-7xl">

        <div className="max-w-3xl">
          <p className="text-xs uppercase tracking-[0.25em] text-white/45">
            How it works
          </p>

          <h2 className="mt-5 text-4xl leading-tight sm:text-5xl">
            A consultation should give you clarity, not pressure.
          </h2>
        </div>

        <div className="mt-20 grid gap-12 md:grid-cols-3">
          {steps.map((step) => (
            <div
              key={step.number}
              className="border-t border-white/15 pt-8"
            >
              <span className="text-xs tracking-[0.2em] text-white/45">
                {step.number}
              </span>

              <h3 className="mt-7 text-2xl">
                {step.title}
              </h3>

              <p className="mt-4 text-sm leading-7 text-white/60">
                {step.text}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-20 overflow-hidden">
          <img
            src="/images/doctor-consultation.jpg"
            alt="Doctor speaking with a patient during a consultation"
            className="h-[420px] w-full object-cover"
          />
        </div>

      </div>
    </section>
  );
}