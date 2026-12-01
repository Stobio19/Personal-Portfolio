import React from "react";
import { ArrowUpRight } from "./icons/Social";

export const rowClass = "group flex items-center justify-between gap-4 py-4";

export function RowContent({ label, value }: { label: string; value: string }) {
  return (
    <>
      <span className="text-sm text-zinc-500 dark:text-zinc-400">{label}</span>
      <span className="flex min-w-0 items-center gap-2 font-medium">
        <span className="truncate transition-colors group-hover:text-blue-600 dark:group-hover:text-blue-400">
          {value}
        </span>
        <ArrowUpRight className="shrink-0 text-zinc-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      </span>
    </>
  );
}
