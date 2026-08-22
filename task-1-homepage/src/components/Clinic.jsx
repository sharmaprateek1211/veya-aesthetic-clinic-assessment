export default function Clinic() {
  return (
    <section id="clinic" className="bg-[#282522] text-[#f7f5f1]">
      <div className="grid lg:grid-cols-2">

        <div className="min-h-[550px]">
          <img
            src="/images/clinic.jpg"
            alt="Inside Veya Aesthetic Clinic"
            className="h-full w-full object-cover"
          />
        </div>

        <div className="flex items-center px-6 py-20 lg:px-16">
          <div className="max-w-xl">
            <p className="mb-5 text-xs uppercase tracking-[0.25em] text-white/50">
              The Clinic
            </p>

            <h2 className="text-4xl leading-tight sm:text-5xl">
              A space designed to feel considered, not clinical.
            </h2>

            <p className="mt-7 text-base leading-8 text-white/65">
              Veya is intentionally calm. From your first conversation to
              your appointment, we want you to have the space to ask
              questions, understand your options and make decisions at your
              own pace.
            </p>

            <a
              href="#consultation"
              className="mt-9 inline-flex rounded-full border border-white/30 px-7 py-4 text-sm hover:bg-white hover:text-[#282522]"
            >
              Meet Veya
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}