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

          <ul className="mt-10 divide-y divide-zinc-200 border-y border-zinc-200 dark:divide-zinc-800 dark:border-zinc-800">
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

        <div className="flex flex-col gap-2 border-t border-zinc-200 py-8 text-sm text-zinc-500 sm:flex-row sm:justify-between dark:border-zinc-800 dark:text-zinc-400">
          <p>© {new Date().getFullYear()} Samuel Tobío</p>
          <p>Built with Next.js and Tailwind CSS</p>
        </div>
      </div>
    </footer>
  );
}
