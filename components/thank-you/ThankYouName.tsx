"use client";

import { useEffect, useState } from "react";

/* Greets the visitor by first name, saved by the lead form just before the redirect. */
export default function ThankYouName() {
  const [name, setName] = useState<string | null>(null);
  useEffect(() => {
    try {
      const n = sessionStorage.getItem("fg_name");
      if (n) setName(n.slice(0, 40));
    } catch {}
  }, []);
  return <h1 id="ty">{name ? `Thank you, ${name}.` : "Thank you."}</h1>;
}
