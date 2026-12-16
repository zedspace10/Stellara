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
  "/simulations": {
    title: "Simulations | Nouri",
    description: "The Big Bang, the birth of stars, a black hole and the making of Earth, step by step.",
  },
  "/simulations/big-bang": {
    title: "The Big Bang | Nouri",
    description: "The first moments of the universe, step by step.",
  },
  "/simulations/earth": {
    title: "The story of Earth | Nouri",
    description: "From a cloud of dust to a world with oceans, step by step.",
  },
  "/simulations/star-birth": {
    title: "Birth of a star | Nouri",
    description: "A cloud of gas collapses and a star switches on, step by step.",
  },
  "/simulations/black-hole": {
    title: "Black holes | Nouri",
    description: "How a black hole bends light and time around it.",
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
