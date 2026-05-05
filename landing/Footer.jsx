import React from "react";

const footerLinks = [
  { label: "עלינו", scrollTo: "about" },
  { label: "תוצאות", scrollTo: "results" },
  { label: "התהליך", scrollTo: "process" },
  { label: "שירותים", scrollTo: "services" },
  { label: "צור קשר", scrollTo: "cta" },
];

export default function Footer() {
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <footer className="bg-[#0d0d0d] border-t border-white/[0.07] py-11 px-6 md:px-12">
      <div className="max-w-[1200px] mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-5 flex-wrap">
        <div className="flex items-center gap-2.5">
          <button onClick={() => scrollTo("hero")} className="text-lg font-black text-white tracking-[-0.5px] bg-transparent border-none cursor-pointer">
            Brand<span className="text-primary">.</span>
          </button>
          <span className="text-[13px] text-white/[0.28]">מותג לא בונים לבד.</span>
        </div>

        <ul className="flex flex-wrap gap-7 list-none">
          {footerLinks.map((link) => (
            <li key={link.scrollTo}>
              <button
                onClick={() => scrollTo(link.scrollTo)}
                className="text-[13px] text-white/[0.32] hover:text-white transition-colors bg-transparent border-none cursor-pointer"
              >
                {link.label}
              </button>
            </li>
          ))}
        </ul>

        <span className="text-xs text-white/20">© 2026 Brand. כל הזכויות שמורות.</span>
      </div>
    </footer>
  );
}