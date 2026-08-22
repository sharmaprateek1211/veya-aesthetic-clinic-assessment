const treatments = [
  {
    title: "Skin Health",
    description:
      "Personalised care focused on supporting clearer, healthier-looking skin.",
    image: "/images/treatment-1.jpg",
  },
  {
    title: "Skin Renewal",
    description:
      "Thoughtful treatments designed to refresh texture and overall skin appearance.",
    image: "/images/treatment-2.jpg",
  },
  {
    title: "Aesthetic Care",
    description:
      "Subtle, considered treatments for people who prefer natural-looking refinement.",
    image: "/images/clinic.jpg",
  },
];

export default function Treatments() {
  return (
    <section id="treatments" className="bg-[#e9e5de] px-6 py-24 lg:px-10 lg:py-32">
      <div className="mx-auto max-w-7xl">

        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="mb-5 text-xs uppercase tracking-[0.25em] text-[#857d73]">
              Treatments
            </p>

            <h2 className="text-4xl sm:text-5xl">
              Care chosen around you.
            </h2>
          </div>

          <p className="max-w-md text-sm leading-7 text-[#69635c]">
            We keep treatment recommendations focused. Your consultation
            helps us understand what is appropriate for your skin and goals.
          </p>
        </div>

        <div className="grid gap-7 md:grid-cols-3">
          {treatments.map((treatment) => (
            <article key={treatment.title} className="group">
              
              <div className="mb-6 aspect-[4/5] overflow-hidden">
                <img
                  src={treatment.image}
                  alt={treatment.title}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />
              </div>

              <h3 className="text-2xl">{treatment.title}</h3>

              <p className="mt-3 text-sm leading-7 text-[#69635c]">
                {treatment.description}
              </p>

            </article>
          ))}
        </div>

      </div>
    </section>
  );
}