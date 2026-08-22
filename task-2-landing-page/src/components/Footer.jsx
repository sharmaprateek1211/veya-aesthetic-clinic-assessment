export default function Footer() {
  return (
    <footer className="bg-[#282522] px-6 py-12 text-white lg:px-10">
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-3">

        <div>
          <p className="text-xl tracking-[0.2em]">
            VEYA
          </p>

          <p className="mt-3 max-w-xs text-sm leading-6 text-white/50">
            Thoughtful aesthetic care for people who want to feel like
            themselves.
          </p>
        </div>

        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-white/40">
            Clinic
          </p>

          <div className="mt-4 flex flex-col gap-3 text-sm text-white/65">
            <a href="#">Our Approach</a>
            <a href="#consultation">Book Consultation</a>
            <a href="#faq">FAQs</a>
          </div>
        </div>

        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-white/40">
            Contact
          </p>

          <div className="mt-4 flex flex-col gap-3 text-sm text-white/65">
            <a href="mailto:hello@veya.example">
              hello@veya.example
            </a>

            <p>India</p>
          </div>
        </div>

      </div>

      <div className="mx-auto mt-12 max-w-7xl border-t border-white/10 pt-6 text-xs text-white/35">
        © 2026 Veya Aesthetic Clinic. All rights reserved.
      </div>
    </footer>
  );
}