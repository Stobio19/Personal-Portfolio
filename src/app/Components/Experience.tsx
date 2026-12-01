import React from "react";
import Section from "./Section";
import Tags from "./Tags";
import { experience } from "../data/profile";

export default function Experience() {
  return (
    <Section id="experience" title="Experience">
      <ol className="space-y-14">
        {experience.map((job) => (
          <li key={job.company}>
            <h3 className="font-medium">
              {job.company}
              {job.context && (
                <span className="font-normal text-brand-950/60 dark:text-brand-50/65"> · {job.context}</span>
              )}
            </h3>

            <ul className="mt-2 space-y-1">
              {job.roles.map((role) => (
                <li
                  key={role.title}
                  className="flex flex-col gap-0.5 text-sm sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
                >
                  <span className="text-brand-950/80 dark:text-brand-50/85">{role.title}</span>
                  <span className="shrink-0 font-mono text-brand-950/60 dark:text-brand-50/65">{role.period}</span>
                </li>
              ))}
            </ul>

            <ul className="mt-4 space-y-2">
              {job.points.map((point) => (
                <li
                  key={point}
                  className="relative pl-5 leading-relaxed text-brand-950/70 before:absolute before:left-0 before:top-[0.7em] before:h-px before:w-2.5 before:bg-brand-300 dark:text-brand-50/65 dark:before:bg-brand-700"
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
