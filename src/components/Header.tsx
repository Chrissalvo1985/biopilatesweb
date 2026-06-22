"use client";

import { NAV_LINKS, SITE } from "@/lib/constants";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const solid = !isHome || scrolled;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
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

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const linkClass = (href: string) => {
    const active = pathname === href;
    const base =
      "rounded-full px-4 py-2 text-sm font-medium transition";
    if (solid) {
      return `${base} ${
        active
          ? "bg-bio-green/15 text-bio-green-dark"
          : "text-bio-charcoal/80 hover:bg-bio-green/10 hover:text-bio-green-dark"
      }`;
    }
    return `${base} ${
      active
        ? "bg-white/15 text-white"
        : "text-white/85 hover:bg-white/10 hover:text-white"
    }`;
  };

  const logoBioClass = solid ? "text-bio-green" : "text-bio-green-light";
  const logoPilatesClass = solid ? "text-bio-charcoal" : "text-white";
  const taglineClass = solid ? "text-bio-green-dark" : "text-white/70";
  const menuBtnClass = solid ? "text-bio-charcoal" : "text-white";

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 h-[var(--header-height)] transition-all duration-300 ${
        solid
          ? "border-b border-bio-green/10 bg-white/90 shadow-sm backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-5 lg:px-8">
        <Link href="/" className="group flex flex-col leading-none">
          <span className="font-display text-2xl font-bold tracking-tight">
            <span className={logoBioClass}>Bio</span>
            <span className={logoPilatesClass}>Pilates</span>
            <sup className={`ml-0.5 text-[10px] ${logoBioClass}`}>®</sup>
          </span>
          <span className={`mt-0.5 text-xs font-medium ${taglineClass}`}>
            {SITE.tagline}
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => (
            <Link key={link.href} href={link.href} className={linkClass(link.href)}>
              {link.label}
            </Link>
          ))}
          <Link
            href={`https://wa.me/${SITE.phoneHref}?text=${encodeURIComponent(SITE.whatsappMessage)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-3 rounded-full bg-bio-green px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-bio-green/25 transition hover:bg-bio-green-dark hover:shadow-lg"
          >
            Reservar clase
          </Link>
        </nav>

        <button
          type="button"
          className={`rounded-xl p-2 lg:hidden ${menuBtnClass}`}
          onClick={() => setOpen(!open)}
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {open && (
        <div className="absolute inset-x-0 top-[var(--header-height)] border-t border-bio-green/10 bg-white px-5 py-6 shadow-lg lg:hidden">
          <nav className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`rounded-xl px-4 py-3 text-base font-medium transition ${
                    active
                      ? "bg-bio-green/10 text-bio-green-dark"
                      : "text-bio-charcoal hover:bg-bio-cream"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <Link
              href={`https://wa.me/${SITE.phoneHref}?text=${encodeURIComponent(SITE.whatsappMessage)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 rounded-xl bg-bio-green px-4 py-3 text-center text-base font-semibold text-white"
            >
              Reservar por WhatsApp
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
