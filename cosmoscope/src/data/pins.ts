// This week in the universe: one new picture a week, placed where it really is.
//
// HOW TO ADD NEXT WEEK'S PIN
// 1. Copy the first block below and paste it at the top of the list (newest first).
// 2. Give it a short id with no spaces, the date the image was released, and the title.
// 3. Position: right ascension (hours, minutes, seconds) and declination (degrees, minutes,
//    seconds, with a minus sign for south), from the NGC/IC Project or SIMBAD.
// 4. Distance in millions of light years. For something very far, use how long its light has
//    been travelling (for example 5,800 for light that left 5.8 billion years ago).
// 5. Image: the image file's web address from NASA or ESA, and its credit line exactly as they
//    give it. Only use images released by NASA or ESA (Hubble, Webb, Chandra and so on).
//    If you can, also save a copy in public/pins/ and name it in "local": the site then shows its
//    own copy, so the picture stays even if NASA or ESA move theirs. The app and link previews
//    still use the NASA or ESA address.
// 6. Body: the science, in our own words, plainly. Reflection is optional: one plain sentence,
//    kept separate from the science, never a slogan. Leave it out if it would sound like one.

export interface Pin {
  id: string;
  /** Date the image was released, as YYYY-MM-DD. */
  date: string;
  title: string;
  object: string;
  ra: [number, number, number];
  dec: [number, number, number];
  /** Distance, or light travel time for very distant things, in millions of light years. */
  mly: number;
  constellation: string;
  image: { src: string; alt: string; credit: string; licence?: string; /** A copy in public/pins/. */ local?: string };
  source: { label: string; href: string };
  body: string[];
  reflection?: string;
}

export const PINS: Pin[] = [
  {
    id: "ngc-602",
    date: "2026-12-18",
    title: "Young stars hidden in the dust",
    object: "NGC 602 in N90",
    ra: [1, 29, 32.1],
    dec: [-73, 33, 38],
    mly: 0.2,
    constellation: "Hydrus, the Little Water Snake",
    image: {
      src: "https://cdn.esawebb.org/archives/images/screen/potm2612a.jpg",
      alt: "Glowing red dust filling most of the picture, crossed by dark blue ridges with green edges, a pair of bright white stars above the centre and a small golden orange glow to the right of centre.",
      credit: "ESA/Webb, NASA & CSA, P. Zeidler, E. Sabbi, A. Nota",
      licence: "CC BY 4.0",
    },
    source: { label: "ESA/Webb: Bringing hidden stars to light", href: "https://esawebb.org/images/potm2612a/" },
    body: [
      "NGC 602 is a young star cluster in the Small Magellanic Cloud, a small galaxy that orbits our own, about 200,000 light years away. It sits inside N90, a bubble of glowing gas about 100 light years across that its hottest stars have cleared out. ESA says star formation here probably began about 8 million years ago, when two shells of gas ran into each other. The first stars lit up 4 to 5 million years ago.",
      "This is Webb's mid infrared view, taken with its MIRI instrument. In visible and near infrared pictures the bright massive stars stand out most, but at these longer wavelengths the dust glows instead, showing very young stars still buried in the clouds. Purple and green show carbon molecules in the dust, blue shows silicate dust, and red shows the longest wavelengths. The orange smudge right of centre, about 8 light years across, may be a new cluster still taking shape.",
      "Astronomers took it to find these hidden young stars and to learn how massive stars set off new star formation around them and affect the discs where planets form. The Small Magellanic Cloud holds fewer heavy elements than the Milky Way, much like galaxies in the early universe.",
      "Its light left about 200,000 years ago, when our own species was still young.",
    ],
  },
  {
    id: "ngc-4394",
    date: "2026-11-24",
    title: "A bar of stars",
    object: "NGC 4394",
    ra: [12, 25, 56.3],
    dec: [18, 12, 50],
    mly: 55,
    constellation: "Coma Berenices, Berenice's Hair",
    image: {
      src: "https://assets.science.nasa.gov/content/dam/science/missions/hubble/galaxies/spiral/Hubble_NGC4394_potm2611a.jpg/jcr:content/renditions/cq5dam.web.1280.1280.jpeg",
      alt: "A spiral galaxy seen from above, with a straight bar of stars running through its bright centre and spiral arms winding out around it.",
      credit: "ESA/Hubble & NASA, E. Peng, D. Thilker and the MAUVE-HST Team",
      licence: "CC BY 4.0",
    },
    source: { label: "NASA: Hubble's new view of NGC 4394 raises the bar", href: "https://science.nasa.gov/missions/hubble/nasa-hubbles-new-view-of-ngc-4394-raises-the-bar/" },
    body: [
      "NGC 4394 is a spiral galaxy about 55 million light years away. It is one of more than a thousand galaxies in the Virgo Cluster, the nearest cluster of galaxies to us. A straight band of stars, called a bar, runs through its centre, and its spiral arms wind out around it. Seen from above, our own Milky Way would probably look much like this.",
      "Bars are common: roughly two in three nearby spiral galaxies have one. They may form when a disc of stars becomes unstable, or when it is nudged by a passing galaxy. Bars are more common now than they were several billion years ago, and some research suggests they do not last forever.",
      "Hubble first photographed NGC 4394 about ten years ago, almost by chance, while it was studying the neighbouring galaxy Messier 85. This new picture adds observations from a programme working out how star formation comes to an end in galaxies crowded into clusters, by measuring the ages of their star clusters. NGC 4394 is one of 40 galaxies in that study.",
      "Its light left about 55 million years ago, when the earliest ancestors of horses, no bigger than a small dog, lived in forests.",
    ],
  },
  {
    id: "at2016blu",
    date: "2026-11-09",
    title: "A star with a hidden partner",
    object: "AT 2016blu in NGC 4559",
    ra: [12, 35, 57.8],
    dec: [27, 57, 35],
    mly: 30,
    constellation: "Coma Berenices, Berenice's Hair",
    image: {
      src: "https://assets.science.nasa.gov/content/dam/science/missions/chandra/2026/at2016blu.jpg/jcr:content/renditions/cq5dam.web.1280.1280.jpeg",
      local: "pins/at2016blu.jpg",
      alt: "A spiral galaxy seen at a steep angle, its pink centre and pale blue arms tilted towards the upper left, with small bright pink points of X-ray light scattered across and around it.",
      credit: "X-ray: NASA/CXC/Univ. of Virginia/M. Aghakhanloo et al.; Optical: SDSS; Image Processing: NASA/CXC/SAO/P. Edmonds",
    },
    source: { label: "NASA: Chandra finds source of star's mysterious outbursts", href: "https://science.nasa.gov/missions/chandra/nasas-chandra-finds-source-of-stars-mysterious-outbursts/" },
    body: [
      "NGC 4559 is a spiral galaxy about 30 million light years away. Near the edge of its disc is a huge, unsteady star called AT 2016blu, at least 33 times the mass of our Sun. Since 2012 astronomers have seen it flare up at least 27 times, and each time it has survived.",
      "The flares come roughly every 113 days. In March 2026, during one of them, NASA's Chandra X-ray Observatory found the star at least 100 times brighter in X-rays than when Chandra last looked, in 2001 and 2002.",
      "The best explanation is a hidden partner, either a black hole or a neutron star, too small to see. The two orbit each other, and each time they pass close, the partner pulls gas off the star. The gas gets so hot that it shines in X-rays. It is the first time X-rays have been seen from this kind of erupting star.",
      "In this picture, X-rays from Chandra are pink, and visible light from the Sloan Digital Sky Survey is blue and white. AT 2016blu is one of a small group of faint dots near the outer edge of the galaxy, close to the middle of the picture.",
      "Its light left about 30 million years ago, not long after ice first began to spread across Antarctica.",
    ],
  },
  {
    id: "m30",
    date: "2026-11-05",
    title: "An ancient ball of stars",
    object: "Messier 30 (NGC 7099)",
    ra: [21, 40, 22.0],
    dec: [-23, 10, 43],
    mly: 0.0275,
    constellation: "Capricornus, the Sea Goat",
    image: {
      src: "https://assets.science.nasa.gov/content/dam/science/missions/hubble/stars/globular-clusters/Hubble_M30_potm2610a.jpg/jcr:content/renditions/cq5dam.web.1280.1280.jpeg",
      alt: "A dense round swarm of thousands of stars, blue and white in the crowded bright centre and mostly yellow further out, with a few larger orange stars in front.",
      credit: "ESA/Hubble & NASA, M. Libralato, G. Piotto, A. Sarajedini",
      licence: "CC BY 4.0",
    },
    source: { label: "NASA: Hubble learns galactic history from stars", href: "https://science.nasa.gov/missions/hubble/hubble-learns-galactic-history-from-stars/" },
    body: [
      "Messier 30 is a globular cluster, a tight ball of stars held together by its own gravity and orbiting our galaxy. Clusters like this hold anywhere from tens of thousands to millions of stars, and they are among the oldest things in the Milky Way, thought to be between about 11.5 and 13.5 billion years old.",
      "This picture combines ultraviolet, visible and near infrared light from three Hubble programmes. One mapped the fainter stars in dozens of clusters, one used bluer light to tell apart different groups of stars within each cluster, and one measured how those stars have moved over 15 years of Hubble observations. Blue stars crowd the bright core, while yellow stars make up most of the cluster further out. The few large orange stars are much closer to us, in front of the cluster.",
      "M30 travels around the Milky Way in the opposite direction to the galaxy's spin, as many globular clusters do. That suggests it may have formed elsewhere and been captured long ago, which makes it useful for working out how our galaxy was put together.",
      "Its light left about 27,500 years ago, during the last ice age, when people in Europe were hunting mammoths and carving small figures from ivory.",
    ],
    reflection: "Its stars were already billions of years old when our Sun formed.",
  },
  {
    id: "cats-head-nebula",
    date: "2026-10-29",
    title: "A cat in the dust",
    object: "Cat's Head Nebula",
    ra: [10, 45, 59.76],
    dec: [-60, 6, 23.76],
    mly: 0.0075,
    constellation: "Carina, the Keel",
    image: {
      src: "https://www.esa.int/var/esa/storage/images/esa_multimedia/images/2026/10/cat_s_head_nebula_webb_nircam_image/27592740-1-eng-GB/Cat_s_Head_Nebula_Webb_NIRCam_image_pillars.jpg",
      alt: "A tall dark filament of dust shaped like a sitting cat with a glowing yellow eye, against a blue field crowded with stars.",
      credit: "NASA, ESA, CSA, STScI. Image Processing: J. Depasquale (STScI)",
      licence: "CC BY 4.0",
    },
    source: { label: "ESA: Cat's Head Nebula (Webb NIRCam image)", href: "https://www.esa.int/ESA_Multimedia/Images/2026/10/Cat_s_Head_Nebula_Webb_NIRCam_image" },
    body: [
      "A dark pillar of dust and gas inside the Carina Nebula, a huge star forming region in our own galaxy. Its outline looks like a cat sitting with its back to us, head turned to the right. One bright spot makes a glowing eye, and it may be a young star still wrapped in dust.",
      "This is Webb's near infrared view. Dust that looks solid to Hubble turns partly see through here, showing the surface of the pillar and a crowd of stars, some still half hidden. A few faint galaxies far beyond the Milky Way show through as well.",
      "Ultraviolet light and winds from massive stars nearby probably carved the shape, wearing away the thinner gas and leaving the denser material standing for now. Hubble's visible light view and Webb's infrared views each show something different, and together they help astronomers study how stars form.",
      "Its light left about 7,500 years ago, when farming was spreading into central Europe and writing had not yet been invented.",
    ],
  },
  {
    id: "n159",
    date: "2026-10-22",
    title: "Stars brewing in a cauldron",
    object: "N159",
    ra: [5, 40, 9.3],
    dec: [-69, 44, 29.5],
    mly: 0.161,
    constellation: "Dorado, the Swordfish",
    image: {
      src: "https://www.esa.int/var/esa/storage/images/esa_multimedia/images/2026/10/stars_brewing_in_a_nebulous_cauldron/27584043-1-eng-GB/Stars_brewing_in_a_nebulous_cauldron_pillars.jpg",
      alt: "Glowing orange and pale blue clouds of gas, hollowed out by bright young stars and crossed by dark red threads.",
      credit: "ESA/Webb, NASA & CSA, E. Sabbi, M. Zamani (ESA/Webb). Acknowledgement: M. H. Özsaraç",
      licence: "CC BY 4.0",
    },
    source: { label: "ESA: Stars brewing in a nebulous cauldron", href: "https://www.esa.int/ESA_Multimedia/Images/2026/10/Stars_brewing_in_a_nebulous_cauldron" },
    body: [
      "A cloud of gas about 230 light years across, in the Large Magellanic Cloud, a small galaxy that circles our own. Thousands of young stars are being born inside it, and the hottest are already carving hollows in the gas they came from.",
      "Webb's infrared camera sees through the dust. Orange shows complex carbon molecules, pale blue is hydrogen lit up by the hot stars, and the dark red threads are cold gas where new stars are still forming.",
      "The whole region is less than three million years old. Its gas holds fewer heavy elements than the Milky Way's, much like galaxies in the early universe, so it shows how stars were made when the universe was young.",
      "Its light left 161,000 years ago, when our own species was still young and living in Africa.",
    ],
    reflection: "Our own Sun formed in a cloud of gas like this one, about 4.6 billion years ago.",
  },
  {
    id: "ngc-1827",
    date: "2026-10-16",
    title: "Spiral's edge",
    object: "NGC 1827",
    ra: [5, 10, 4.4],
    dec: [-36, 57, 37],
    mly: 37,
    constellation: "Columba, the Dove",
    image: {
      src: "https://assets.science.nasa.gov/content/dam/science/missions/hubble/galaxies/spiral/Hubble_NGC1827_1_flat_FINAL.jpg/jcr:content/renditions/cq5dam.web.1280.1280.jpeg",
      alt: "The spiral galaxy NGC 1827 seen almost edge on, a thin bright band of stars crossed by dark dust.",
      credit: "NASA, ESA, Michael Jones (California Institute of Technology). Image processing: Gladys Kober (NASA/Catholic University of America)",
    },
    source: { label: "NASA: Hubble spies spiral's edge", href: "https://science.nasa.gov/missions/hubble/nasas-hubble-spies-spirals-edge/" },
    body: [
      "A spiral galaxy seen almost perfectly side on, like a dinner plate held up to your eye. Billions of stars, flattened into a thin line of light.",
      "The light in this picture left it about 37 million years ago, when Antarctica was still largely free of ice and there were no humans for tens of millions of years to come.",
      "Hubble took it while studying 260 small galaxies around 22 galaxies like the Milky Way. Small galaxies are a test of our best ideas about how the universe built itself, and so far those ideas do not quite fit.",
    ],
  },
  {
    id: "macs-j0454",
    date: "2026-09-29",
    title: "Cosmic house of mirrors",
    object: "MACS J0454.1-0300",
    ra: [4, 54, 11.04],
    dec: [-3, 0, 51.75],
    mly: 5800,
    constellation: "Orion",
    image: {
      src: "https://www.esa.int/var/esa/storage/images/esa_multimedia/images/2026/09/galaxies_in_a_cosmic_house_of_mirrors/27538440-1-eng-GB/Galaxies_in_a_cosmic_house_of_mirrors_pillars.jpg",
      alt: "A cluster of golden galaxies, with stretched orange arcs of much more distant galaxies bent around it.",
      credit: "ESA/Webb, NASA & CSA, L. Furtak, S. Fujimoto",
      licence: "CC BY 4.0",
    },
    source: { label: "ESA: Galaxies in a cosmic house of mirrors", href: "https://www.esa.int/ESA_Multimedia/Images/2026/09/Galaxies_in_a_cosmic_house_of_mirrors" },
    body: [
      "The golden galaxies belong to a cluster whose light set out when the universe was about 8 billion years old, before our Sun had formed.",
      "The cluster is so heavy it bends space, and with it the light of galaxies far behind. The stretched orange shapes are much more distant galaxies, magnified and warped as their light passes through.",
      "One shines from just 800 million years after the Big Bang. Its light has been bent along several paths, so we see the same galaxy several times at once.",
    ],
  },
  {
    id: "ngc-4698",
    date: "2026-09-18",
    title: "A chaotic secret",
    object: "NGC 4698",
    ra: [12, 48, 23.0],
    dec: [8, 29, 18],
    mly: 55,
    constellation: "Virgo",
    image: {
      src: "https://science.nasa.gov/wp-content/uploads/2026/09/potm2609a.jpg?w=1280",
      alt: "The spiral galaxy NGC 4698, with a glowing centre and faint dusty arms forming a ring around the edge of its disc.",
      credit: "ESA/Hubble & NASA, D. Thilker, the MAUVE-HST Team",
      licence: "CC BY 4.0",
    },
    source: { label: "NASA: Hubble spots an out of sync galaxy", href: "https://science.nasa.gov/uncategorized/nasas-hubble-spots-an-out-of-sync-galaxy/" },
    body: [
      "A spiral galaxy in the Virgo Cluster. Its arms stay out at the edge of the disc, keeping away from the glowing centre.",
      "The secret is at the core: the stars and gas nearest the centre spin at a right angle to the rest of the galaxy. Astronomers think something from outside caused it, perhaps gas falling in, or a smaller galaxy swallowed long ago.",
      "Its light left it about 55 million years ago, around the time Earth was so warm that palm trees grew near the Arctic.",
    ],
  },
];

/** The newest pin. */
export const LATEST_PIN = [...PINS].sort((a, b) => b.date.localeCompare(a.date))[0];

/** Right ascension in hours and declination in degrees, as plain numbers. */
export function pinRaDec(p: Pin) {
  const [h, m, s] = p.ra;
  const [d, dm, ds] = p.dec;
  const sign = d < 0 || Object.is(d, -0) ? -1 : 1;
  return { ra: h + m / 60 + s / 3600, dec: sign * (Math.abs(d) + dm / 60 + ds / 3600) };
}

/** The picture to show on this site: our own copy if there is one, otherwise NASA's or ESA's. */
export function pinImage(p: Pin) {
  return p.image.local ? `${import.meta.env.BASE_URL}${p.image.local}` : p.image.src;
}

/** Plain words for how far away it is. */
export function pinDistance(p: Pin) {
  if (p.mly >= 1000) return `light that left ${(p.mly / 1000).toFixed(1)} billion years ago`;
  if (p.mly < 1) return `${(Math.round(p.mly * 10000) * 100).toLocaleString("en-GB")} light years away`;
  return `${p.mly < 10 ? p.mly.toFixed(1) : Math.round(p.mly)} million light years away`;
}

export function pinDate(p: Pin) {
  return new Date(p.date + "T12:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
}

/** Released in the last ten days, so it can honestly be called new this week. */
export function isThisWeek(p: Pin, now = Date.now()) {
  return now - Date.parse(p.date + "T12:00:00Z") < 10 * 86400000;
}
