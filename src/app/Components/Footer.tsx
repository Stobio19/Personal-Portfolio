import React from "react";
import Section from "./Section";
import EmailRow from "./EmailRow";
import { RowContent, rowClass } from "./ContactRow";
import { GITHUB_URL, LINKEDIN_URL } from "../data/profile";

const links = [
  { label: "LinkedIn", value: "samuel-leonardo-tobio-florez", href: LINKEDIN_URL },
  { label: "GitHub", value: "Stobio19", href: GITHUB_URL },
];

export default function Footer() {
  return (
    <footer>
      <div className="mx-auto max-w-5xl px-6">
        <Section id="contact" title="Contact">
          <p className="max-w-xl text-2xl font-semibold tracking-tight sm:text-3xl">
            Have a project or an opportunity in mind? Let&apos;s talk.
          </p>

          <ul className="mt-10 divide-y divide-brand-50 border-y border-brand-50 dark:divide-white/10 dark:border-white/10">
            <li>
              <EmailRow />
            </li>
            {links.map((link) => (
              <li key={link.label}>
                <a href={link.href} target="_blank" rel="noopener noreferrer" className={rowClass}>
                  <RowContent label={link.label} value={link.value} />
                </a>
              </li>
            ))}
          </ul>
        </Section>

        <div className="flex flex-col gap-2 border-t border-brand-50 py-8 text-sm text-brand-950/60 sm:flex-row sm:justify-between dark:border-white/10 dark:text-brand-50/65">
          <p>© {new Date().getFullYear()} Samuel Tobío</p>
          <p>Built with Next.js and Tailwind CSS</p>
        </div>
      </div>
    </footer>
  );
}
