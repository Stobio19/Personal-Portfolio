"use client";

import React, { useEffect, useState } from "react";
import { EMAIL_PARTS } from "../data/profile";
import { RowContent, rowClass } from "./ContactRow";

// Builds the address in the browser so it never appears in the static HTML,
// which keeps it away from simple scrapers and spam bots.
export default function EmailRow() {
  const [email, setEmail] = useState<string | null>(null);

  useEffect(() => {
    setEmail(EMAIL_PARTS.join("@"));
  }, []);

  if (!email) {
    return (
      <span className={rowClass}>
        <RowContent label="Email" value="…" />
      </span>
    );
  }

  return (
    <a href={`mailto:${email}`} className={rowClass}>
      <RowContent label="Email" value={email} />
    </a>
  );
}
