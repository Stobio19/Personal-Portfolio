import React from "react";
import Section from "./Section";
import Tags from "./Tags";
import { ArrowUpRight } from "./icons";
import { projects } from "../data/profile";

export default function Projects() {
  return (
    <Section id="projects" title="Projects">
      <ul className="grid gap-4 sm:grid-cols-2">
        {projects.map((project) => (
          <li
            key={project.name}
            className="group relative flex flex-col rounded-lg border border-brand-50 p-5 transition-colors hover:border-brand-200 dark:border-white/10 dark:hover:border-white/25"
          >
            <div className="flex items-baseline justify-between gap-4">
              <h3 className="font-medium">
                {project.url ? (
                  <a href={project.url} target="_blank" rel="noopener noreferrer" className="after:absolute after:inset-0">
                    {project.name}
                  </a>
                ) : (
                  project.name
                )}
              </h3>
              {project.url && (
                <ArrowUpRight className="shrink-0 text-brand-300 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              )}
            </div>
            <p className="mt-1 font-mono text-xs text-brand-950/60 dark:text-brand-50/65">{project.period}</p>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-brand-950/70 dark:text-brand-50/65">
              {project.description}
            </p>
            <Tags items={project.tags} label="Technologies" />
          </li>
        ))}
      </ul>
    </Section>
  );
}
