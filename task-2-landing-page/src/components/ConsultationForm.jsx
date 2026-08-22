import { Lock, ArrowRight } from "lucide-react";
import { useState } from "react";

export default function ConsultationForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <section
      id="consultation"
      className="px-6 py-24 lg:px-10 lg:py-32"
    >
      <div className="mx-auto max-w-6xl">

        <div className="grid overflow-hidden bg-[#e9e5de] lg:grid-cols-2">

          {/* Content */}
          <div className="flex flex-col justify-center p-8 sm:p-12 lg:p-16">
            <p className="text-xs uppercase tracking-[0.25em] text-[#857d73]">
              Start with a conversation
            </p>

            <h2 className="mt-5 text-4xl leading-tight sm:text-5xl">
              Book your free Skin Confidence Consultation.
            </h2>

            <p className="mt-6 text-sm leading-7 text-[#69635c]">
              Tell us a little about what you would like help with and our
              team will get back to you to arrange your consultation.
            </p>

            <div className="mt-8 overflow-hidden">
              <img
                src="/images/treatment.jpg"
                alt="Calm skincare treatment setting"
                className="h-64 w-full object-cover"
              />
            </div>
          </div>

          {/* Form */}
          <div className="bg-white p-8 sm:p-12 lg:p-16">

            {submitted ? (
              <div className="flex min-h-[450px] flex-col items-center justify-center text-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#e9e5de]">
                  ✓
                </div>

                <h3 className="mt-7 text-3xl">
                  Thank you.
                </h3>

                <p className="mt-4 max-w-sm text-sm leading-7 text-[#69635c]">
                  Your consultation request has been received. Our team will
                  contact you to arrange the next step.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">

                <div>
                  <label className="mb-2 block text-xs font-medium">
                    Full name
                  </label>

                  <input
                    type="text"
                    required
                    placeholder="Your name"
                    className="w-full border border-[#d8d2ca] bg-[#faf9f7] px-4 py-4 text-sm outline-none focus:border-[#282522]"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-xs font-medium">
                    Phone number
                  </label>

                  <input
                    type="tel"
                    required
                    placeholder="Your phone number"
                    className="w-full border border-[#d8d2ca] bg-[#faf9f7] px-4 py-4 text-sm outline-none focus:border-[#282522]"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-xs font-medium">
                    Email address
                  </label>

                  <input
                    type="email"
                    required
                    placeholder="you@example.com"
                    className="w-full border border-[#d8d2ca] bg-[#faf9f7] px-4 py-4 text-sm outline-none focus:border-[#282522]"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-xs font-medium">
                    What would you like help with?
                  </label>

                  <textarea
                    rows="4"
                    placeholder="Tell us briefly about your skin concerns..."
                    className="w-full resize-none border border-[#d8d2ca] bg-[#faf9f7] px-4 py-4 text-sm outline-none focus:border-[#282522]"
                  />
                </div>

                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-2 bg-[#282522] px-6 py-4 text-sm text-white hover:bg-[#403b35]"
                >
                  Book My Free Consultation
                  <ArrowRight size={16} />
                </button>

                <div className="flex items-center justify-center gap-2 text-xs text-[#857d73]">
                  <Lock size={13} />
                  <span>Your information is treated with care.</span>
                </div>

              </form>
            )}

          </div>
        </div>

      </div>
    </section>
  );
}