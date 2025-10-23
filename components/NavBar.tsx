"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import clsx from "clsx";

const links = [
  { href: "/", label: "Home" },
  { href: "/how-it-works", label: "Come funziona" },
  { href: "/agencies", label: "Per agenzie" },
  { href: "/clients", label: "Per clienti" },
  { href: "/pricing", label: "Prezzi" },
  { href: "/security", label: "Sicurezza" },
  { href: "/faq", label: "FAQ" }
];

export function NavBar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-dark-950/95 backdrop-blur-xl shadow-lg">
      <div className="container-narrow">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 font-bold text-xl tracking-tight hover:no-underline group">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-500 to-brand-600 flex items-center justify-center text-sm shadow-lg shadow-brand-500/50 group-hover:scale-110 transition-transform">
              PR
            </div>
            <span>Prompt Review</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={clsx(
                  "px-4 py-2 rounded-lg text-sm font-medium transition-all hover:no-underline hover:bg-white/10",
                  pathname === l.href
                    ? "bg-white/10 text-brand-300"
                    : "text-white/80 hover:text-white"
                )}
              >
                {l.label}
              </Link>
            ))}
          </nav>

          {/* CTA + Mobile menu button */}
          <div className="flex items-center gap-3">
            <Link href="/contact" className="btn btn-primary hidden sm:inline-flex">
              Prenota demo
            </Link>

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg hover:bg-white/10 transition-colors"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <nav className="lg:hidden py-4 space-y-1 border-t border-white/10 animate-fade-in">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setMobileMenuOpen(false)}
                className={clsx(
                  "block px-4 py-3 rounded-lg text-base font-medium transition-all hover:no-underline",
                  pathname === l.href
                    ? "bg-white/10 text-brand-300"
                    : "text-white/80 hover:bg-white/5 hover:text-white"
                )}
              >
                {l.label}
              </Link>
            ))}
            <Link
              href="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="block mt-4 btn btn-primary w-full sm:hidden"
            >
              Prenota demo
            </Link>
          </nav>
        )}
      </div>
    </header>
  );
}
