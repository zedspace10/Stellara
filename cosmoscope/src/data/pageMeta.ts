// What a shared link shows before anyone opens it: the title and the line underneath, in
// WhatsApp, iMessage, Instagram and search results. Apps that make these previews do not run the
// site's code, so the server writes these into the page for each address. Plain JSON-like data
// with no imports, so the build can read it too.

export interface PageMeta {
  title: string;
  description: string;
}

export const SITE_META: PageMeta = {
  title: "Nouri: see where you are in the universe",
  description:
    "A 3D map of the universe, what is in your sky tonight, and notes that travel at the speed of light.",
};

export const PAGE_META: Record<string, PageMeta> = {
  "/": SITE_META,
  "/note": {
    title: "Send a note | Nouri",
    description: "Write a line and send it towards a star. Nouri follows it at the speed of light.",
  },
  "/discoveries": {
    title: "This week in the universe | Nouri",
    description: "New pictures from Hubble, Webb and other telescopes, each placed where it really is.",
  },
  "/tonight": {
    title: "Tonight | Nouri",
    description: "The Moon, the planets and what else is in your sky tonight.",
  },
  "/scale": {
    title: "Scale of the universe | Nouri",
    description: "Zoom from the Planck length out to the whole observable universe.",
  },
  "/exoplanets": {
    title: "Other worlds | Nouri",
    description: "More than 6,000 planets found around other stars.",
  },
  "/about": {
    title: "About Nouri",
    description: "What Nouri is, who makes it, and where the science comes from.",
  },
  "/credits": {
    title: "Sources and credits | Nouri",
    description: "Where every fact, image and dataset on Nouri comes from.",
  },
  "/privacy": {
    title: "Privacy | Nouri",
    description: "Nouri collects no personal data.",
  },
};

// Pages that have been retired, and where their old links now go. The site and the server both
// use this list. "/*" at the end covers everything underneath.
export const RETIRED: [string, string][] = [
  ["/simulations", "/"],
  ["/simulations/*", "/"],
  ["/universe", "/"],
  ["/apod", "/discoveries"],
  ["/blog", "/discoveries"],
  ["/blog/*", "/discoveries"],
  ["/constellations", "/tonight"],
  ["/galaxy", "/"],
  ["/explore", "/"],
  ["/observatory", "/tonight"],
  ["/history", "/tonight"],
  ["/discover", "/tonight"],
  ["/news", "/tonight"],
  ["/launches", "/tonight"],
  ["/blackholes", "/"],
  ["/build-universe", "/"],
  ["/education", "/"],
  ["/glossary", "/"],
];
