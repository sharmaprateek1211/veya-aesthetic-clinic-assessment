import { ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-[760px] overflow-hidden">
      
      <img
        src="/images/hero.jpg"
        alt="Veya Aesthetic Clinic"
        className="absolute inset-0 h-full w-full object-cover"
      />

      <div className="absolute inset-0 bg-black/35" />

      <div className="relative mx-auto flex min-h-[760px] max-w-7xl items-end px-6 pb-20 lg:px-10 lg:pb-28">
        <div className="max-w-3xl text-white">
          
          <p className="mb-6 text-xs font-medium uppercase tracking-[0.3em]">
            Veya Aesthetic Clinic
          </p>

          <h1 className="text-5xl leading-[1.05] sm:text-6xl lg:text-8xl">
            A quieter approach
            <br />
            to looking like you.
          </h1>

          <p className="mt-7 max-w-xl text-base leading-7 text-white/90 sm:text-lg">
            Thoughtful aesthetic care for skin that looks healthy,
            natural and unmistakably yours.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              href="#consultation"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-4 text-sm font-medium text-[#282522] hover:bg-[#e9e5de]"
            >
              Book a Consultation
              <ArrowRight size={16} />
            </a>

            <a
              href="#approach"
              className="inline-flex items-center justify-center rounded-full border border-white/60 px-7 py-4 text-sm text-white hover:bg-white/10"
            >
              Discover Our Approach
            </a>
          </div>

        </div>
      </div>
    </section>
  );
}