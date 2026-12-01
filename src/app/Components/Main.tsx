import React from "react";
import { GitHub, LinkedIn } from "./icons/Social";
import { GITHUB_URL, LINKEDIN_URL } from "../data/profile";

const iconLink =
  "inline-flex h-11 w-11 items-center justify-center rounded-md text-zinc-500 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100";

export default function Main() {
  return (
    <section id="top" className="pb-20 pt-20 sm:pb-28 sm:pt-32">
      <p className="mb-6 font-mono text-sm text-zinc-500 dark:text-zinc-400">
        Systems &amp; Computer Engineer · Bogotá, Colombia
      </p>

      <h1 className="max-w-3xl text-4xl font-semibold tracking-tight sm:text-6xl">
        Hi, I&apos;m Samuel. I build software and automate processes.
      </h1>

      <p className="mt-6 max-w-2xl text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
        Software developer working with React, Django and Python, focused on
        automating processes and turning data into better operational
        decisions. Currently pursuing a Master&apos;s in Artificial
        Intelligence.
      </p>

      <div className="mt-10 flex flex-wrap items-center gap-3">
        <a
          href="#contact"
          className="inline-flex h-11 items-center rounded-md bg-zinc-900 px-5 text-sm font-medium text-white transition-colors hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300"
        >
          Get in touch
        </a>
        <a
          href="#experience"
          className="inline-flex h-11 items-center rounded-md border border-zinc-300 px-5 text-sm font-medium transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-900"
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
    </section>
  );
}
