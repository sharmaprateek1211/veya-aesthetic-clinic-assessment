export default function Footer() {
  return (
    <footer className="border-t border-[#ded9d2] px-6 py-10 lg:px-10">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 text-sm text-[#69635c] md:flex-row md:items-center">

        <div>
          <p className="tracking-[0.2em] text-[#282522]">VEYA</p>
          <p className="mt-2">
            Thoughtful aesthetic care.
          </p>
        </div>

        <div className="flex gap-6">
          <a href="#" className="hover:text-[#282522]">
            Instagram
          </a>

          <a href="#" className="hover:text-[#282522]">
            Contact
          </a>

          <a href="#" className="hover:text-[#282522]">
            Privacy
          </a>
        </div>

      </div>
    </footer>
  );
}