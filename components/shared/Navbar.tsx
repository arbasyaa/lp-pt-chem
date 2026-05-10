"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

const navItems = [
  { label: "Tentang", href: "/about" },
  { label: "Layanan", href: "/services" },
  { label: "Retail", href: "/retail" },
  { label: "Pelatihan", href: "/training" }
] as const;

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        isScrolled
          ? "bg-white/75 backdrop-blur-xl shadow-[0_8px_30px_rgba(11,22,37,0.08)]"
          : "bg-transparent"
      )}
    >
      <nav className="mx-auto flex h-20 w-full max-w-6xl items-center justify-between px-5">
        <Link href="/" className="flex items-center gap-3 text-sm font-semibold tracking-[0.18em] text-chem-blue">
          <span className="relative h-10 w-10 overflow-hidden rounded-full border border-chem-blue/20 bg-white/85 shadow-[0_8px_18px_-12px_rgba(11,22,37,0.45)]">
            <Image
              src="/assets/logo/logo.png"
              alt="Logo PT Chem Energy Semesta"
              fill
              sizes="40px"
              className="object-contain p-1"
              priority
            />
          </span>
          <span className="hidden sm:inline">PT CHEM ENERGY SEMESTA</span>
          <span className="sm:hidden">PT CHEM</span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-chem-slate/80 transition-colors hover:text-chem-green"
            >
              {item.label}
            </Link>
          ))}
        </div>

        <button
          type="button"
          aria-expanded={isMobileMenuOpen}
          aria-label="Toggle menu"
          onClick={() => setIsMobileMenuOpen((prev) => !prev)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-chem-blue/20 bg-white/70 text-chem-blue md:hidden"
        >
          <span className="sr-only">Menu</span>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            {isMobileMenuOpen ? (
              <path
                d="M6 6L18 18M18 6L6 18"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            ) : (
              <path
                d="M4 7H20M4 12H20M4 17H20"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            )}
          </svg>
        </button>
      </nav>

      <div
        className={cn(
          "border-t border-chem-blue/10 bg-white/95 backdrop-blur-xl transition-all duration-300 md:hidden",
          isMobileMenuOpen
            ? "max-h-[260px] opacity-100"
            : "pointer-events-none max-h-0 opacity-0"
        )}
      >
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-1 px-5 py-4">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className="rounded-xl px-3 py-2 text-sm font-medium text-chem-slate/85 transition-colors hover:bg-chem-blue/5 hover:text-chem-blue"
            >
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </header>
  );
}
