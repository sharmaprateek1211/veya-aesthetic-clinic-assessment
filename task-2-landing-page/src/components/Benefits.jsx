import {
  ClipboardCheck,
  MessageCircle,
  ShieldCheck,
} from "lucide-react";

const benefits = [
  {
    icon: MessageCircle,
    title: "Start with questions",
    text: "Tell us what is bothering you and what you would like to understand.",
  },
  {
    icon: ClipboardCheck,
    title: "Get a clearer picture",
    text: "Discuss your skin and explore options that may or may not be appropriate.",
  },
  {
    icon: ShieldCheck,
    title: "Decide at your pace",
    text: "There is no obligation to book a treatment after your consultation.",
  },
];

export default function Benefits() {
  return (
    <section className="px-6 py-24 lg:px-10 lg:py-28">
      <div className="mx-auto max-w-7xl">

        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs uppercase tracking-[0.25em] text-[#857d73]">
            Why start with a consultation?
          </p>

          <h2 className="mt-5 text-4xl sm:text-5xl">
            Because you shouldn't have to guess.
          </h2>

          <p className="mt-6 text-base leading-8 text-[#69635c]">
            A consultation gives you room to understand your options before
            deciding whether any treatment is right for you.
          </p>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {benefits.map((benefit) => {
            const Icon = benefit.icon;

            return (
              <article
                key={benefit.title}
                className="border-t border-[#d8d2ca] pt-8"
              >
                <Icon size={25} strokeWidth={1.4} />

                <h3 className="mt-7 text-2xl">
                  {benefit.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-[#69635c]">
                  {benefit.text}
                </p>
              </article>
            );
          })}
        </div>

      </div>
    </section>
  );
}