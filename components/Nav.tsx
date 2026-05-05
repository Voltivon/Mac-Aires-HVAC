"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X, Phone } from "lucide-react";
import { business } from "@/lib/business";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/services/air-conditioning", label: "Air Conditioning" },
  { href: "/services/heating", label: "Heating" },
  { href: "/services/installation", label: "Installation" },
  { href: "/service-area", label: "Service Area" },
  { href: "/about", label: "About" },
  { href: "/reviews", label: "Reviews" },
  { href: "/contact", label: "Contact" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 w-full border-b transition-all duration-300 ease-trust",
        scrolled
          ? "border-border bg-white/85 backdrop-blur-lg shadow-soft"
          : "border-transparent bg-white"
      )}
    >
      <div className="container-page flex h-16 items-center justify-between lg:h-20">
        <Link href="/" className="flex items-center gap-2.5 group" aria-label={`${business.name} home`}>
          <Logo />
          <div className="flex flex-col leading-none">
            <span className="font-display text-base font-bold text-primary tracking-tight">
              Mac&apos;s Aire
            </span>
            <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-accent">
              Service · Since 1983
            </span>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-1 text-sm">
          {navItems.slice(1).map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-lg px-3 py-2 font-medium text-secondary hover:text-primary hover:bg-muted/60 transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={business.phoneHref}
            className="hidden md:inline-flex btn-primary text-sm tabular"
            aria-label={`Call ${business.phone}`}
          >
            <Phone className="h-4 w-4" aria-hidden />
            {business.phone}
          </a>
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="lg:hidden rounded-lg border border-border bg-white p-2.5 text-primary"
            aria-label="Open menu"
          >
            <Menu className="h-5 w-5" aria-hidden />
          </button>
        </div>
      </div>

      {open && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true">
          <div
            className="absolute inset-0 bg-primary/60 backdrop-blur-sm"
            onClick={() => setOpen(false)}
            aria-hidden
          />
          <div className="absolute right-0 top-0 h-full w-[88%] max-w-sm bg-white shadow-lift animate-fade-up">
            <div className="flex items-center justify-between border-b border-border px-5 py-4">
              <span className="font-display font-bold text-primary">Menu</span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-lg p-2 text-secondary hover:text-primary hover:bg-muted"
                aria-label="Close menu"
              >
                <X className="h-5 w-5" aria-hidden />
              </button>
            </div>
            <nav className="flex flex-col gap-1 p-4">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="rounded-lg px-4 py-3 text-base font-semibold text-primary hover:bg-muted"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
            <div className="px-5 pb-6">
              <a href={business.phoneHref} className="btn-primary w-full text-base tabular">
                <Phone className="h-4 w-4" aria-hidden />
                Call {business.phone}
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

function Logo() {
  return (
    <span
      className="grid h-10 w-10 place-items-center rounded-xl bg-navy-gradient text-white shadow-card"
      aria-hidden
    >
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M12 2L4 6v6c0 5 3.5 8.5 8 10 4.5-1.5 8-5 8-10V6l-8-4z"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
        <path
          d="M9.5 12l1.8 1.8L15 10"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}
