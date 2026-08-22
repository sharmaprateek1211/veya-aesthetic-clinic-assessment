import { Menu, X } from "lucide-react";
import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="absolute left-0 right-0 top-0 z-50">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <nav className="flex h-24 items-center justify-between border-b border-white/30">
          
          <a href="#" className="text-xl tracking-[0.18em] text-white">
            VEYA
          </a>

          <div className="hidden items-center gap-9 text-sm text-white md:flex">
            <a href="#approach" className="hover:opacity-70">
              Our Approach
            </a>

            <a href="#treatments" className="hover:opacity-70">
              Treatments
            </a>

            <a href="#clinic" className="hover:opacity-70">
              The Clinic
            </a>

            <a
              href="#consultation"
              className="rounded-full bg-white px-6 py-3 text-[#282522] hover:bg-[#e9e5de]"
            >
              Book a Consultation
            </a>
          </div>

          <button
            onClick={() => setOpen(!open)}
            className="text-white md:hidden"
            aria-label="Toggle menu"
          >
            {open ? <X size={25} /> : <Menu size={25} />}
          </button>
        </nav>

        {open && (
          <div className="absolute left-0 right-0 top-24 bg-[#f7f5f1] p-6 text-[#282522] md:hidden">
            <div className="flex flex-col gap-5">
              <a href="#approach" onClick={() => setOpen(false)}>
                Our Approach
              </a>

              <a href="#treatments" onClick={() => setOpen(false)}>
                Treatments
              </a>

              <a href="#clinic" onClick={() => setOpen(false)}>
                The Clinic
              </a>

              <a
                href="#consultation"
                onClick={() => setOpen(false)}
                className="rounded-full bg-[#282522] px-5 py-3 text-center text-white"
              >
                Book a Consultation
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}