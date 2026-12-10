"use client";

import { useEffect } from "react";

/* Runs the page behaviour (3D hero, live demos, planner, lead form, scroll effects) once the server rendered markup is in place. */
export default function SiteEffects() {
  useEffect(() => {
    let cancelled = false;
    Promise.all([import("three"), import("@/lib/site")])
      .then(([THREE, site]) => {
        if (!cancelled) site.initSite(THREE);
      })
      .catch(() => {
        import("@/lib/site").then((site) => !cancelled && site.initSite(null));
      });
    return () => {
      cancelled = true;
    };
  }, []);
  return null;
}
