import React, { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const navLinks = [
{ label: "עלינו", href: "#about", scrollTo: "about" },
{ label: "תוצאות", href: "#testimonials", scrollTo: "testimonials" },
{ label: "תהליך", href: "#solution", scrollTo: "solution" },
{ label: "שירותים", href: "#services", scrollTo: "services" },
{ label: "דוגמאות לפרסומות", href: "https://www.youtube.com/playlist?list=PL5nNTFYc1lNOo_jNehAtuvF7jBkATIyGN", external: true }];


export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className="fixed top-0 right-0 left-0 z-50 transition-all duration-300"
      style={{
        background: scrolled ? "rgba(13,13,13,0.95)" : "rgba(13,13,13,0.88)",
        backdropFilter: "blur(16px)",
        borderBottom: "1px solid rgba(255,255,255,0.07)"
      }}>
      
      <div className="max-w-[1200px] mx-auto px-6 md:px-12 h-[68px] flex items-center justify-between">
        <a href="#" className="text-[22px] font-black text-white tracking-tight no-underline">
          Brand<span className="text-primary">.</span>
        </a>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-white p-2">
          
          {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>

        {/* Desktop nav */}
        <ul className="hidden md:flex items-center gap-9 list-none">
          {navLinks.map((link) =>
          <li key={link.href}>
              {link.external ? (
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-medium text-white/50 hover:text-white transition-colors no-underline">
                  {link.label}
                </a>
              ) : (
                <button
                  onClick={() => document.getElementById(link.scrollTo)?.scrollIntoView({ behavior: "smooth" })}
                  className="text-sm font-medium text-white/50 hover:text-white transition-colors bg-transparent border-none cursor-pointer">
                  {link.label}
                </button>
              )}
            </li>
          )}
          <li>
            <button
              onClick={() => document.getElementById("cta")?.scrollIntoView({ behavior: "smooth" })}
              className="bg-primary hover:bg-primary/85 text-white text-sm font-bold px-6 py-2.5 rounded-lg transition-colors cursor-pointer whitespace-nowrap">
              לשיחת ייעוץ ←
            </button>
          </li>
        </ul>
      </div>

      {/* Mobile menu */}
      {menuOpen &&
      <div className="md:hidden bg-[#0d0d0d] border-t border-white/5 px-6 pb-6 pt-4 space-y-4">
          {navLinks.map((link) =>
          link.external ? (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="block text-base text-white/60 hover:text-white transition-colors no-underline">
              {link.label}
            </a>
          ) : (
            <button
              key={link.href}
              onClick={() => { document.getElementById(link.scrollTo)?.scrollIntoView({ behavior: "smooth" }); setMenuOpen(false); }}
              className="block w-full text-right text-base text-white/60 hover:text-white transition-colors bg-transparent border-none cursor-pointer">
              {link.label}
            </button>
          )
        )}
          <button
            onClick={() => { document.getElementById("cta")?.scrollIntoView({ behavior: "smooth" }); setMenuOpen(false); }}
            className="block w-full bg-primary text-white text-center font-bold py-3 rounded-lg cursor-pointer mt-4">
            פגישה חינם ←
          </button>
        </div>
      }
    </nav>);

}