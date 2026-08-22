import { useState } from "react";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    question: "Is the consultation really free?",
    answer:
      "Yes. The Skin Confidence Consultation is offered at no cost. It is designed to help you understand your concerns and possible next steps.",
  },
  {
    question: "Do I have to book a treatment afterwards?",
    answer:
      "No. There is no obligation to book a treatment after your consultation.",
  },
  {
    question: "What should I expect during the consultation?",
    answer:
      "You can expect a calm conversation about your concerns, skincare routine and what you would like to achieve. If appropriate, the team can discuss possible options.",
  },
  {
    question: "What if I don't know which treatment I need?",
    answer:
      "That's completely fine. You do not need to know the treatment beforehand. That's one of the reasons the consultation exists.",
  },
];

export default function FAQ() {
  const [active, setActive] = useState(null);

  return (
    <section id="faq" className="bg-[#e9e5de] px-6 py-24 lg:px-10 lg:py-28">
      <div className="mx-auto max-w-4xl">

        <div className="text-center">
          <p className="text-xs uppercase tracking-[0.25em] text-[#857d73]">
            Frequently asked
          </p>

          <h2 className="mt-5 text-4xl sm:text-5xl">
            Before you book
          </h2>
        </div>

        <div className="mt-14 border-t border-[#cfc8bf]">
          {faqs.map((faq, index) => {
            const isOpen = active === index;

            return (
              <div
                key={faq.question}
                className="border-b border-[#cfc8bf]"
              >
                <button
                  onClick={() =>
                    setActive(isOpen ? null : index)
                  }
                  className="flex w-full items-center justify-between py-6 text-left"
                >
                  <span className="pr-6 text-base font-medium">
                    {faq.question}
                  </span>

                  {isOpen ? (
                    <Minus size={18} />
                  ) : (
                    <Plus size={18} />
                  )}
                </button>

                {isOpen && (
                  <div className="pb-6 pr-10 text-sm leading-7 text-[#69635c]">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}