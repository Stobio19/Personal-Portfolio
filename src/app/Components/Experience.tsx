import React from "react";
import Section from "./Section";
import Tags from "./Tags";
import { experience } from "../data/profile";

export default function Experience() {
  return (
    <Section id="experience" index="01" title="Experience">
      <ol className="relative space-y-12 border-l border-slate-200 pl-8 dark:border-white/10">
        {experience.map((job, i) => (
          <li key={job.company} className="relative">
            <span
              aria-hidden="true"
              className={`absolute -left-[38px] top-1.5 h-3 w-3 rounded-full border-2 ${
                i === 0
                  ? "border-brand-600 bg-brand-600 ring-4 ring-brand-100 dark:border-brand-400 dark:bg-brand-400 dark:ring-brand-500/20"
                  : "border-slate-300 bg-white dark:border-slate-600 dark:bg-ink"
              }`}
            />

            <h3 className="font-semibold">
              {job.company}
              {job.context && (
                <span className="font-normal text-slate-500 dark:text-slate-400"> · {job.context}</span>
              )}
            </h3>

            <ul className="mt-2 space-y-1">
              {job.roles.map((role) => (
                <li
                  key={role.title}
                  className="flex flex-col gap-0.5 text-sm sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
                >
                  <span className="text-slate-700 dark:text-slate-300">{role.title}</span>
                  <span className="shrink-0 font-mono text-slate-500 dark:text-slate-400">{role.period}</span>
                </li>
              ))}
            </ul>

            <ul className="mt-4 space-y-2">
              {job.points.map((point) => (
                <li
                  key={point}
                  className="relative pl-5 leading-relaxed text-slate-600 before:absolute before:left-0 before:top-[0.7em] before:h-px before:w-2.5 before:bg-brand-400 dark:text-slate-400 dark:before:bg-brand-500"
                >
                  {point}
                </li>
              ))}
            </ul>

            <Tags items={job.tags} label="Technologies" />
          </li>
        ))}
      </ol>
    </Section>
  );
}
