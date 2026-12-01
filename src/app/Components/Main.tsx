import React from "react";
import { GitHub, LinkedIn, ArrowUpRight } from "./icons";
import { GITHUB_URL, LINKEDIN_URL } from "../data/profile";

const iconLink =
  "inline-flex h-11 w-11 items-center justify-center rounded-md text-slate-500 transition-colors hover:bg-slate-100 hover:text-brand-600 dark:text-slate-400 dark:hover:bg-white/5 dark:hover:text-brand-400";

const facts = [
  { label: "Currently", value: "Senior Professional at CIDET" },
  { label: "Studying", value: "M.Sc. in Artificial Intelligence" },
  { label: "Based in", value: "Bogotá, Colombia" },
];

export default function Main() {
  return (
    <section id="top" className="relative pb-20 pt-20 sm:pb-24 sm:pt-32">
      <div aria-hidden="true" className="hero-backdrop pointer-events-none absolute -top-16 bottom-0 left-1/2 -z-10 w-screen -translate-x-1/2" />

      <div className="animate-fade-up">
        <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-brand-100 bg-white/70 px-3 py-1 font-mono text-xs text-brand-700 backdrop-blur dark:border-brand-400/20 dark:bg-white/5 dark:text-brand-300">
          <span className="h-1.5 w-1.5 rounded-full bg-brand-600 dark:bg-brand-400" />
          Systems &amp; Computer Engineer
        </p>

        <h1 className="max-w-3xl text-4xl font-semibold tracking-tight sm:text-6xl sm:leading-[1.05]">
          Hi, I&apos;m <span className="text-brand-600 dark:text-brand-400">Samuel</span>. I build software and
          automate processes.
        </h1>

        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-600 dark:text-slate-400">
          Software developer working with React, Django and Python, focused on
          automating processes and turning data into better operational
          decisions.
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-3">
          <a
            href="#contact"
            className="group inline-flex h-11 items-center gap-2 rounded-md bg-brand-600 px-5 text-sm font-medium text-white shadow-sm shadow-brand-600/20 transition-colors hover:bg-brand-700 dark:bg-brand-500 dark:shadow-none dark:hover:bg-brand-400"
          >
            Get in touch
            <ArrowUpRight className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
          <a
            href="#experience"
            className="inline-flex h-11 items-center rounded-md border border-slate-300 bg-white px-5 text-sm font-medium transition-colors hover:border-slate-400 dark:border-white/15 dark:bg-transparent dark:hover:bg-white/5"
          >
            View experience
          </a>

          <div className="ml-1 flex items-center gap-1">
            <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className={iconLink}>
              <GitHub className="text-xl" />
            </a>
            <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className={iconLink}>
              <LinkedIn className="text-lg" />
            </a>
          </div>
        </div>

        <dl className="mt-16 grid gap-6 border-t border-slate-200 pt-6 sm:grid-cols-3 dark:border-white/10">
          {facts.map((fact) => (
            <div key={fact.label}>
              <dt className="font-mono text-xs uppercase tracking-[0.2em] text-slate-500 dark:text-slate-500">
                {fact.label}
              </dt>
              <dd className="mt-2 text-sm font-medium">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
