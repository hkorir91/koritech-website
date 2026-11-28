"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { href: "/#about", label: "About" },
  { href: "/#services", label: "Services" },
  { href: "/#why-koritech", label: "Why Koritech" },
  { href: "/#portfolio", label: "Portfolio" },
  { href: "/#clients", label: "Who We Serve" },
  { href: "/#contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open
          ? "bg-navy-950/95 shadow-lg shadow-navy-950/30 backdrop-blur"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="/" className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-md bg-gold-500 font-display text-xl font-extrabold text-navy-950">
            K
          </span>
          <span className="leading-tight">
            <span className="block font-display text-lg font-bold tracking-wide text-white">
              KORITECH
            </span>
            <span className="block text-[10px] font-semibold uppercase tracking-[0.28em] text-gold-400">
              Learning Systems
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-8 lg:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-navy-100 transition-colors hover:text-gold-400"
            >
              {link.label}
            </a>
          ))}
          <a href="/#contact" className="btn-gold !px-5 !py-2.5">
            Request a School Website
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="rounded-md p-2 text-white lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {open && (
        <nav className="border-t border-navy-800 bg-navy-950/95 px-4 pb-6 pt-2 backdrop-blur lg:hidden">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block border-b border-navy-800/60 py-3.5 text-base font-medium text-navy-100 hover:text-gold-400"
            >
              {link.label}
            </a>
          ))}
          <a
            href="/#contact"
            onClick={() => setOpen(false)}
            className="btn-gold mt-5 w-full"
          >
            Request a School Website
          </a>
        </nav>
      )}
    </header>
  );
}
