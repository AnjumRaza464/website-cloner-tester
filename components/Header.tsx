"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { nav } from "@/lib/mockData";
import ThemeToggle from "@/components/ThemeToggle";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastY = useRef(0);
  const pathname = usePathname();

  // hide the header when scrolling down, reveal it when scrolling up / at top
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      if (y < 90) setHidden(false);
      else if (y > lastY.current + 4) setHidden(true);
      else if (y < lastY.current - 4) setHidden(false);
      lastY.current = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // close menu on route change + lock scroll when open
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      {/* Fullscreen gradient menu overlay — kept OUTSIDE <header> so its
          `fixed inset-0` is relative to the viewport. A transform /
          backdrop-filter on the header would otherwise trap it inside the
          thin header box, letting the page show through behind it. */}
      <div
        className={`fixed inset-0 z-40 brand-gradient grain transition-opacity duration-500 ${
          open
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
        aria-hidden={!open}
      >
        <nav className="relative z-10 flex h-full flex-col justify-center container-w">
          <ul className="space-y-1 md:space-y-3">
            {nav.map((item, i) => {
              const active = pathname === item.href;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    tabIndex={open ? 0 : -1}
                    aria-current={active ? "page" : undefined}
                    className={`display block w-fit text-5xl leading-tight transition-all duration-300 md:text-7xl ${
                      active
                        ? "text-bg"
                        : "text-white/90 hover:text-bg hover:translate-x-3"
                    }`}
                    style={{
                      transitionDelay: open ? `${i * 60 + 100}ms` : "0ms",
                      transform: open ? "translateY(0)" : "translateY(20px)",
                      opacity: open ? 1 : 0,
                    }}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <p className="serif-italic mt-10 text-lg text-bg/80">
            Where unicorns are born.
          </p>
        </nav>
      </div>

      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          open
            ? "py-5"
            : scrolled
              ? "bg-bg/80 backdrop-blur-md py-3 border-b border-line"
              : "py-5"
        } ${hidden && !open ? "-translate-y-full" : "translate-y-0"}`}
      >
        <div className="container-w flex items-center justify-between">
          <Link href="/" aria-label="UniKyn home" className="relative z-[60]">
            <Image
              src="/unikyn-logo.png"
              alt="UniKyn — Where unicorns are born"
              width={400}
              height={133}
              priority
              className="h-9 w-auto md:h-10"
            />
          </Link>

          <div className="relative z-[60] flex items-center gap-3">
            {!open && <ThemeToggle />}
            <button
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              className={`flex h-11 w-11 items-center justify-center rounded-full border transition ${
                open
                  ? "border-white/50 text-white hover:border-white hover:text-white"
                  : "border-line text-fg hover:border-accent hover:text-accent"
              }`}
            >
              <span className="sr-only">Menu</span>
              {open ? (
                <CloseIcon />
              ) : (
                <div className="flex flex-col gap-[5px]">
                  <span className="block h-[2px] w-6 bg-current" />
                  <span className="block h-[2px] w-6 bg-current" />
                </div>
              )}
            </button>
          </div>
        </div>
      </header>
    </>
  );
}

function CloseIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M18 6 6 18M6 6l12 12" strokeLinecap="round" />
    </svg>
  );
}
