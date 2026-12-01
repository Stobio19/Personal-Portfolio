import React from "react";

type SectionProps = {
  id: string;
  index: string;
  title: string;
  children: React.ReactNode;
};

export default function Section({ id, index, title, children }: SectionProps) {
  return (
    <section
      id={id}
      className="grid gap-8 border-t border-slate-200 py-16 sm:py-24 md:grid-cols-[180px_1fr] md:gap-12 dark:border-white/10"
    >
      <h2 className="flex items-baseline gap-3 font-mono text-xs uppercase tracking-[0.2em] md:sticky md:top-24 md:self-start md:pt-1">
        <span className="text-brand-600 dark:text-brand-400">{index}</span>
        <span className="text-slate-500 dark:text-slate-400">{title}</span>
      </h2>
      <div>{children}</div>
    </section>
  );
}
