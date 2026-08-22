import { ArrowUpRight } from "lucide-react";

export default function CTA() {
  return (
    <section id="consultation" className="px-6 py-28 lg:px-10 lg:py-36">
      <div className="mx-auto max-w-4xl text-center">

        <p className="mb-5 text-xs uppercase tracking-[0.25em] text-[#857d73]">
          Start with a conversation
        </p>

        <h2 className="text-5xl leading-tight sm:text-6xl">
          Not sure what your skin needs?
        </h2>

        <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-[#69635c]">
          You don't need to know the treatment before you book.
          Start with a calm conversation about your skin, your concerns
          and what you are looking for.
        </p>

        <a
          href="#"
          className="mt-9 inline-flex items-center gap-2 rounded-full bg-[#282522] px-8 py-4 text-sm text-white hover:bg-[#3a3631]"
        >
          Book a Consultation
          <ArrowUpRight size={16} />
        </a>

      </div>
    </section>
  );
}