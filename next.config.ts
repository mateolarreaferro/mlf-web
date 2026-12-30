import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Production calls the separate Python function; these local development
  // files must never be traced into the Node proxy's deployment bundle.
  outputFileTracingExcludes: {
    "/api/weekly-notes/graph": ["./agents2026-mateo/**/*", "./python/**/*", "./public/**/*", "./.env*", "./.satie/**/*", "./.git/**/*"],
    "/api/theo/[...op]": ["./hosted/**/*", "./python/**/*", "./public/**/*", "./.env*", "./.git/**/*"],
    "/api/headwave/[...op]": ["./hosted/**/*", "./python/**/*", "./public/**/*", "./.env*", "./.git/**/*"],
  },
  /*
    /agents is the class site: a static three.js world copied into
    public/agents by `npm run sync:agents`. Next serves files in public/ but
    not a folder's index, so name it. The page sets its own <base>, which is
    what lets its relative URLs work without a trailing slash.

    /theo, /headwave, /sticky-notes, /eyelab and /mala are hosted projects, copied into public/ by
    `npm run sync:demos` with their asset URLs already rooted at /<slug>/.
  */
  // The REML talk was built at /reml-presentation and moved to /reml on
  // 2026-12-04; the old address still lands on it.
  async redirects() {
    return [
      { source: "/reml-presentation", destination: "/reml", permanent: false },
      // MaLa was first published as Lydia, at /lydia, on 2026-12-30.
      { source: "/lydia", destination: "/mala", permanent: false },
    ];
  },
  async rewrites() {
    return [
      { source: "/agents", destination: "/agents/index.html" },
      { source: "/theo", destination: "/theo/index.html" },
      { source: "/headwave", destination: "/headwave/index.html" },
      { source: "/sticky-notes", destination: "/sticky-notes/index.html" },
      { source: "/eyelab", destination: "/eyelab/index.html" },
      { source: "/mala", destination: "/mala/index.html" },
    ];
  },
};

export default nextConfig;
