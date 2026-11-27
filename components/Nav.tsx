"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { site } from "@/lib/site";
import { useSiteSettings } from "@/components/SiteSettings";

const menuItems = [
  { href: "/about", label: "ABOUT" },
  { href: "/classes", label: "SCHEDULE" },
  { href: "/events", label: "EVENTS" },
  { href: "/gallery", label: "GALLERY" },
  { href: "/contact", label: "CONTACT" },
];

export default function Nav() {
  const s = useSiteSettings();
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const close = () => setOpen(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      {/* ══ CLEAN HEADER BAR ══ */}
      <header data-surface="cream" className="sticky top-0 z-50 border-b-2 border-plum bg-[#0c0c11]/95 backdrop-blur-md">
        <div className="mx-auto flex h-20 sm:h-[5.5rem] max-w-[1280px] items-center justify-between px-5 sm:px-8">
          {/* Brand Logo & Title */}
          <Link href="/" className="flex flex-col items-center group py-1 leading-none" aria-label={`${site.brand} — home`}>
            <Image
              src="/images/logo.png"
              alt={`${site.brand} logo`}
              width={264}
              height={160}
              className="h-9 sm:h-11 w-auto shrink-0 object-contain transition-transform group-hover:scale-105"
              priority
            />
            <span className="display mt-1 text-[0.68rem] sm:text-[0.76rem] tracking-tight whitespace-nowrap text-plum/90">
              The Legends of Bollywood
            </span>
          </Link>

          {/* Clean Hamburger Menu Button (Visible on all screen sizes) */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="main-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="flex items-center gap-2.5 rounded-full border-2 border-marigold/40 bg-marigold/10 px-4 py-2 text-cream transition-all hover:border-marigold hover:bg-marigold/20 hover:scale-105"
          >
            <span className="text-xs sm:text-sm font-extrabold uppercase tracking-widest text-[#d3bb8f]">
              {open ? "CLOSE" : "MENU"}
            </span>
            <span aria-hidden="true" className="relative block h-4 w-5">
              <span
                className={`absolute left-0 block h-0.5 w-5 bg-[#d3bb8f] transition-all duration-300 ${
                  open ? "top-1.5 rotate-45" : "top-0.5"
                }`}
              />
              <span
                className={`absolute left-0 block h-0.5 w-5 bg-[#d3bb8f] transition-all duration-300 ${
                  open ? "opacity-0" : "top-2"
                }`}
              />
              <span
                className={`absolute left-0 block h-0.5 w-5 bg-[#d3bb8f] transition-all duration-300 ${
                  open ? "top-1.5 -rotate-45" : "top-3.5"
                }`}
              />
            </span>
          </button>
        </div>
      </header>

      {/* ══ FULL-SCREEN / SLIDE-IN HAMBURGER MENU DRAWER ══ */}
      <div
        id="main-menu"
        aria-hidden={!open}
        className={`fixed inset-0 z-50 flex justify-end bg-black/80 backdrop-blur-md transition-all duration-300 ${
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        onClick={close}
      >
        {/* Slide-over Card / Drawer */}
        <div
          className={`relative flex h-full w-full max-w-md flex-col justify-between border-l border-[#2a241b] bg-[#14120e] p-8 sm:p-10 shadow-2xl transition-transform duration-300 ${
            open ? "translate-x-0" : "translate-x-full"
          }`}
          onClick={(e) => e.stopPropagation()}
        >
            {/* Drawer Top: Brand & Close Button */}
            <div className="flex items-center justify-between border-b border-[#2a241b] pb-6">
              <Link href="/" onClick={close} className="flex items-center gap-3">
                <Image
                  src="/images/logo.png"
                  alt={`${site.brand} logo`}
                  width={140}
                  height={80}
                  className="h-8 w-auto object-contain"
                />
                <span className="text-xs font-bold uppercase tracking-wider text-[#d3bb8f]">
                  The Legends of Bollywood
                </span>
              </Link>
              <button
                type="button"
                onClick={close}
                aria-label="Close menu"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-marigold/30 text-cream hover:bg-marigold/20 transition-colors"
              >
                ✕
              </button>
            </div>

            {/* Menu Links: ABOUT, SCHEDULE, EVENTS, GALLERY, CONTACT */}
            <nav className="my-auto flex flex-col py-6" aria-label="Main Navigation">
              {menuItems.map((item) => {
                const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={close}
                    className={`display group flex items-center justify-between border-b border-[#2a241b] py-4 text-2xl sm:text-3xl font-extrabold tracking-wider transition-all ${
                      isActive ? "text-marigold pl-2" : "text-[#f0ece4] hover:text-[#f9daac] hover:pl-2"
                    }`}
                  >
                    <span>{item.label}</span>
                    <span className="text-xs font-bold tracking-widest text-[#d3bb8f] opacity-0 transition-opacity group-hover:opacity-100">
                      →
                    </span>
                  </Link>
                );
              })}
            </nav>

            {/* Drawer Footer: CTA & Phone */}
            <div className="border-t border-[#2a241b] pt-6 text-center">
              <Link
                href="/contact"
                onClick={close}
                className="btn btn-primary w-full !py-3.5 text-sm font-extrabold uppercase tracking-widest shadow-xl"
              >
                Book a Trial Class
              </Link>
              <p className="mt-4 text-xs font-medium text-cream/70">
                Call or Text:{" "}
                <a href={`tel:${s.phone}`} className="font-bold text-[#d3bb8f] hover:underline">
                  {s.phoneDisplay}
                </a>
              </p>
            </div>
          </div>
        </div>

      {/* Persistent mobile bottom bar */}
      <div className="fixed inset-x-3 bottom-3 z-30 flex gap-2 !bg-transparent md:hidden" data-surface="cream">
        <a href={`tel:${s.phone}`} className="btn btn-ghost flex-1 bg-cream shadow-lg" aria-label={`Call ${s.phoneDisplay}`}>
          Call
        </a>
        <Link href="/contact" className="btn btn-primary flex-[2] shadow-lg">
          Book a trial class
        </Link>
      </div>
    </>
  );
}
