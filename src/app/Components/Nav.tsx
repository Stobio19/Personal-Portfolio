"use client";

import React, { useEffect, useState } from "react";
import { Close, Menu, Moon, Sun } from "./icons";

const links = [
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#education", label: "Education" },
  { href: "#contact", label: "Contact" },
];

export default function Nav() {
  const [isDark, setIsDark] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [active, setActive] = useState("");

  // Highlight the link of the section currently in view.
  useEffect(() => {
    const sections = links
      .map((link) => document.querySelector(link.href))
      .filter((el): el is Element => el !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    setIsDark(document.documentElement.classList.contains("dark"));

    const closeOnDesktop = () => {
      if (window.innerWidth >= 768) setIsMenuOpen(false);
    };
    window.addEventListener("resize", closeOnDesktop);
    return () => window.removeEventListener("resize", closeOnDesktop);
  }, []);

  const toggleTheme = () => {
    const next = !isDark;
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("theme", next ? "dark" : "light");
    } catch {}
    setIsDark(next);
  };

  const iconButton =
    "inline-flex h-9 w-9 items-center justify-center rounded-md text-brand-950/70 transition-colors hover:bg-brand-50 hover:text-brand-500 dark:text-brand-50/65 dark:hover:bg-white/5 dark:hover:text-brand-200";

  return (
    <header className="sticky top-0 z-50 border-b border-brand-50 bg-white/80 backdrop-blur-md dark:border-white/10 dark:bg-brand-950/80">
      <nav className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
        <a href="#top" className="font-semibold tracking-tight">
          Samuel Tobío
        </a>

        <div className="flex items-center gap-1">
          <ul className="mr-2 hidden items-center gap-1 md:flex">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  aria-current={active === link.href ? "true" : undefined}
                  className={`rounded-md px-3 py-2 text-sm transition-colors hover:text-brand-500 dark:hover:text-brand-200 ${
                    active === link.href
                      ? "text-brand-500 dark:text-brand-200"
                      : "text-brand-950/70 dark:text-brand-50/65"
                  }`}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <button
            type="button"
            onClick={toggleTheme}
            className={iconButton}
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
          >
            {isDark ? <Sun className="text-lg" /> : <Moon className="text-lg" />}
          </button>

          <button
            type="button"
            onClick={() => setIsMenuOpen((open) => !open)}
            className={`${iconButton} md:hidden`}
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
          >
            {isMenuOpen ? <Close className="text-lg" /> : <Menu className="text-lg" />}
          </button>
        </div>
      </nav>

      <div
        id="mobile-menu"
        hidden={!isMenuOpen}
        className="border-t border-brand-50 md:hidden dark:border-white/10"
      >
        <ul className="mx-auto flex max-w-5xl flex-col px-6 py-3">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className="block py-3 text-brand-950/80 dark:text-brand-50/85"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
