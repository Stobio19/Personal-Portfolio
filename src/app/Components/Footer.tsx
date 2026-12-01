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
        <Section id="contact" index="05" title="Contact">
          <div className="rounded-2xl bg-brand-50 p-6 ring-1 ring-brand-100 sm:p-10 dark:bg-brand-500/[0.07] dark:ring-brand-400/15">
            <p className="max-w-xl text-2xl font-semibold tracking-tight sm:text-3xl">
              Have a project or an opportunity in mind?{" "}
              <span className="text-brand-600 dark:text-brand-400">Let&apos;s talk.</span>
            </p>
            <p className="mt-3 max-w-lg text-slate-600 dark:text-slate-400">
              The quickest way to reach me is by email or LinkedIn.
            </p>

            <ul className="mt-8 divide-y divide-brand-100 border-y border-brand-100 dark:divide-white/10 dark:border-white/10">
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
          </div>
        </Section>

        <div className="flex flex-col gap-2 border-t border-slate-200 py-8 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between dark:border-white/10 dark:text-slate-400">
          <p>© {new Date().getFullYear()} Samuel Tobío · Built with Next.js and Tailwind CSS</p>
          <a href="#top" className="transition-colors hover:text-brand-600 dark:hover:text-brand-400">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
