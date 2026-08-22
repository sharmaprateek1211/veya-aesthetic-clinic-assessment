import { ArrowRight, ShieldCheck, Sparkles, UserRound } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="grid min-h-[760px] lg:grid-cols-2">

        {/* Left Content */}
        <div className="flex items-center bg-[#e9e5de] px-6 pb-16 pt-36 lg:px-16 lg:pt-32">
          <div className="mx-auto w-full max-w-xl">

            <p className="mb-6 text-xs font-medium uppercase tracking-[0.25em] text-[#857d73]">
              Free Skin Confidence Consultation
            </p>

            <h1 className="text-5xl leading-[1.05] sm:text-6xl">
              Not sure what your skin actually needs?
            </h1>

            <p className="mt-7 max-w-lg text-base leading-8 text-[#69635c]">
              Get a calm, expert consultation before spending money on
              treatments. Understand your skin, ask your questions and leave
              with a clearer idea of what makes sense for you.
            </p>

            <a
              href="#consultation"
              className="mt-9 inline-flex items-center gap-2 rounded-full bg-[#282522] px-7 py-4 text-sm text-white hover:bg-[#403b35]"
            >
              Book My Free Consultation
              <ArrowRight size={16} />
            </a>

            <div className="mt-12 grid grid-cols-3 gap-4 border-t border-[#d2cbc2] pt-7">
              <div>
                <UserRound size={20} strokeWidth={1.5} />

                <p className="mt-3 text-xs leading-5 text-[#69635c]">
                  Personalised
                  <br />
                  guidance
                </p>
              </div>

              <div>
                <ShieldCheck size={20} strokeWidth={1.5} />

                <p className="mt-3 text-xs leading-5 text-[#69635c]">
                  Honest
                  <br />
                  conversation
                </p>
              </div>

              <div>
                <Sparkles size={20} strokeWidth={1.5} />

                <p className="mt-3 text-xs leading-5 text-[#69635c]">
                  No-pressure
                  <br />
                  approach
                </p>
              </div>
            </div>

          </div>
        </div>

        {/* Image */}
        <div className="relative min-h-[520px] lg:min-h-[760px]">
          <img
            src="/images/hero-consultation.jpg"
            alt="Woman during a calm aesthetic consultation"
            className="absolute inset-0 h-full w-full object-cover"
          />

          <div className="absolute bottom-6 right-6 max-w-[230px] bg-white/90 p-5 backdrop-blur-sm">
            <p className="text-xs uppercase tracking-[0.18em] text-[#857d73]">
              VEYA
            </p>

            <p className="mt-2 text-sm leading-6">
              Thoughtful care.
              <br />
              Natural confidence.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}