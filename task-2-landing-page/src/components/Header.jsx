import { Menu, X } from "lucide-react";
import { useState } from "react";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="absolute left-0 right-0 top-0 z-50">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <nav className="flex h-24 items-center justify-between border-b border-white/30">
          <a
            href="#"
            className="text-xl tracking-[0.2em] text-white"
          >
            VEYA
          </a>

          <div className="hidden items-center gap-8 text-sm text-white md:flex">
            <a href="#process" className="hover:opacity-70">
              How It Works
            </a>

            <a href="#faq" className="hover:opacity-70">
              FAQs
            </a>

            <a
              href="#consultation"
              className="rounded-full bg-white px-6 py-3 text-[#282522] hover:bg-[#ebe7e0]"
            >
              Book Free Consultation
            </a>
          </div>

          <button
            onClick={() => setOpen(!open)}
            className="text-white md:hidden"
            aria-label="Open menu"
          >
            {open ? <X size={25} /> : <Menu size={25} />}
          </button>
        </nav>

        {open && (
          <div className="absolute left-0 right-0 top-24 bg-[#f7f5f1] p-6 md:hidden">
            <div className="flex flex-col gap-5">
              <a href="#process" onClick={() => setOpen(false)}>
                How It Works
              </a>

              <a href="#faq" onClick={() => setOpen(false)}>
                FAQs
              </a>

              <a
                href="#consultation"
                onClick={() => setOpen(false)}
                className="rounded-full bg-[#282522] px-5 py-3 text-center text-white"
              >
                Book Free Consultation
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}