import React from "react";

type SectionProps = {
  id: string;
  title: string;
  children: React.ReactNode;
};

export default function Section({ id, title, children }: SectionProps) {
  return (
    <section
      id={id}
      className="grid gap-8 border-t border-brand-50 py-16 sm:py-20 md:grid-cols-[180px_1fr] md:gap-12 dark:border-white/10"
    >
      <h2 className="md:sticky md:top-24 md:self-start font-mono text-xs uppercase tracking-[0.2em] text-brand-500 dark:text-brand-200 md:pt-1">
        {title}
      </h2>
      <div>{children}</div>
    </section>
  );
}
