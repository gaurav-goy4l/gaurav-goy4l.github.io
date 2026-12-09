"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navLinks = [
  { href: "/projects", label: "Projects" },
  { href: "/blogs", label: "Writing" },
  { href: "/lifestyle", label: "Interests" },
  { href: "/resume", label: "Experience" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav aria-label="Main navigation" className="fixed top-0 w-full z-50 border-b border-outline-variant/20 bg-background/90 backdrop-blur-xl">
      <div className="site-shell flex justify-between items-center py-6">
        <Link
          href="/"
          aria-label="Gaurav Goyal, home"
          className="text-lg font-semibold tracking-tight text-foreground font-headline"
        >
          Gaurav Goyal<span className="text-primary">.</span>
        </Link>

        <div className="hidden md:flex gap-10 items-center">
          {navLinks.map(({ href, label }) => {
            const isActive =
              pathname.startsWith(href) ||
              (href === "/lifestyle" && ["/books", "/travel"].some((route) => pathname.startsWith(route)));
            return (
              <Link
                key={href}
                href={href}
                aria-current={isActive ? "page" : undefined}
                className={`text-sm transition-colors duration-300 ${
                  isActive
                    ? "text-foreground border-b-2 border-primary-container pb-1"
                    : "text-muted hover:text-primary"
                }`}
              >
                {label}
              </Link>
            );
          })}
        </div>

        <div className="flex items-center gap-4">
          <a
            href="https://www.linkedin.com/in/gaurav-goyal-4a850a173/"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-block bg-primary-container text-on-primary-container px-6 py-2 rounded-md font-label text-xs font-bold uppercase tracking-widest active:scale-95 transition-transform"
          >
            Contact
          </a>
          <button
            className="md:hidden text-foreground"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
          >
            <span className="material-symbols-outlined text-2xl">
              {mobileOpen ? "close" : "menu"}
            </span>
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div id="mobile-navigation" className="md:hidden px-6 pb-6 space-y-4 border-t border-outline-variant/20">
          {navLinks.map(({ href, label }) => {
            const isActive =
              pathname.startsWith(href) ||
              (href === "/lifestyle" && ["/books", "/travel"].some((route) => pathname.startsWith(route)));
            return (
              <Link
                key={href}
                href={href}
                aria-current={isActive ? "page" : undefined}
                onClick={() => setMobileOpen(false)}
                className={`block font-headline tracking-tighter font-bold uppercase text-sm py-2 transition-colors ${
                  isActive ? "text-foreground" : "text-muted"
                }`}
              >
                {label}
              </Link>
            );
          })}
          <a
            href="https://www.linkedin.com/in/gaurav-goyal-4a850a173/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-primary-container text-on-primary-container px-6 py-2 rounded-md font-label text-xs font-bold uppercase tracking-widest"
          >
            Contact
          </a>
        </div>
      )}
    </nav>
  );
}
