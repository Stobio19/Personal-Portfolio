import React from "react";
import Section from "./Section";
import Tags from "./Tags";
import { education, certifications } from "../data/profile";

export default function Education() {
  return (
    <Section id="education" title="Education">
      <ol className="space-y-10">
        {education.map((item) => (
          <li key={item.degree}>
            <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
              <h3 className="font-medium">{item.degree}</h3>
              <span className="shrink-0 font-mono text-sm text-brand-950/60 dark:text-brand-50/65">{item.period}</span>
            </div>
            <p className="mt-1 text-sm text-brand-950/60 dark:text-brand-50/65">{item.school}</p>
            {item.details && (
              <p className="mt-3 leading-relaxed text-brand-950/70 dark:text-brand-50/65">{item.details}</p>
            )}
            {item.tags && <Tags items={item.tags} label="Relevant coursework" />}
          </li>
        ))}
      </ol>

      <h3 className="mb-4 mt-16 font-mono text-xs uppercase tracking-[0.2em] text-brand-950/60 dark:text-brand-50/65">
        Certifications
      </h3>
      <ul className="divide-y divide-brand-50 border-y border-brand-50 dark:divide-white/10 dark:border-white/10">
        {certifications.map((cert) => (
          <li key={cert.name} className="flex items-baseline justify-between gap-6 py-3">
            <span className="min-w-0">
              <span className="block text-sm font-medium">{cert.name}</span>
              <span className="block text-sm text-brand-950/60 dark:text-brand-50/65">{cert.issuer}</span>
            </span>
            <span className="shrink-0 font-mono text-sm text-brand-950/60 dark:text-brand-50/65">{cert.year}</span>
          </li>
        ))}
      </ul>
    </Section>
  );
}
