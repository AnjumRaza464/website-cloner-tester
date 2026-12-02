// ----------------------------------------------------------------------
// Mock / demo data for the UniKyn site (Artistic Shelter "Bridge" layout)
// Images are local, curated files in /public/images (magenta duotone via CSS)
// ----------------------------------------------------------------------

/** local image path helper — name maps to /public/images/<name>.jpg
 *  (the optional width/height args are ignored; kept for call-site compatibility) */
export const img = (name: string, _w?: number, _h?: number) => `/images/${name}.jpg`;

/** shared gallery / instagram image pool */
export const pool = ["g1", "g2", "g3", "g4", "g5", "g6", "g7", "g8"].map((n) =>
  img(n)
);

export const nav = [
  { label: "Home", href: "/" },
  { label: "About us", href: "/about-us" },
  { label: "Team", href: "/team" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Contact Us", href: "/contact-us" },
];

export const site = {
  name: "UniKyn",
  tagline: "Where unicorns are born.",
  blurb:
    "UniKyn is an AI-native venture studio building the next generation of ambitious companies.",
  address1: "3 Wakehurst Street",
  address2: "New York, NY 10002",
  phone: "+1-202-555-0133",
  email: "hello@unikyn.com",
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/company/unikyn/" },
    { label: "Facebook", href: "https://web.facebook.com/unikynofficial" },
    { label: "Instagram", href: "#" },
    { label: "Dribbble", href: "#" },
  ],
};

export const homeSlides = [
  {
    n: "01",
    title: "Best Creative Solutions",
    text: "Apparently we had reached a great height in the atmosphere, for the sky was a dead black and the stars were rushing down.",
    image: img("hero-1"),
  },
  {
    n: "02",
    title: "Developing Big Concepts",
    text: "We turn raw ideas into living brands — blending technology, agentic workflows and creative growth under one roof.",
    image: img("hero-2"),
  },
  {
    n: "03",
    title: "A New Epoch Arrives",
    text: "A shared engine for founders. Strategy, design and engineering, aligned to ship something genuinely new.",
    image: img("hero-3"),
  },
  {
    n: "04",
    title: "Agency Of Your Choice",
    text: "Where unicorns are born. Partner with a studio obsessed with bold concepts and measurable momentum.",
    image: img("hero-4"),
  },
];

export const skills = [
  { label: "Strategy", value: 82 },
  { label: "Technology", value: 68 },
  { label: "Creative Growth", value: 91 },
];

export const awards = [
  { title: "Adobe Award For 2026", text: "Recognised for design systems at scale." },
  { title: "Branding Of The Year", text: "Best identity across emerging venture studios." },
  { title: "Photoset Berlin 2025", text: "Honoured for bold editorial direction." },
  { title: "Awwwards Web Award", text: "Site of the day for immersive storytelling." },
  { title: "Best Studio Of NYC", text: "Voted top creative partner by founders." },
  { title: "Product Launch Award", text: "Fastest zero-to-one launch of the year." },
  { title: "Client Campaign Award", text: "Highest engagement lift for a seed brand." },
  { title: "Flashforward 2024", text: "Pioneering work in agentic experiences." },
  { title: "Future Makers Prize", text: "For companies building what comes next." },
];

export const testimonials = [
  {
    quote:
      "UniKyn didn't just design our brand — they engineered momentum. Six weeks in, we had a product people lined up for.",
    name: "Katje Borgesius",
    role: "Founder, Northwind",
    avatar: img("testi-1"),
  },
  {
    quote:
      "The shared engine is real. Strategy, design and engineering moved as one team and it showed in every metric.",
    name: "Roger Mexico",
    role: "CEO, Parabola",
    avatar: img("testi-2"),
  },
  {
    quote:
      "Working with this studio felt like cheating. Bold concepts, shipped fast, with the polish of a decade-old brand.",
    name: "Pirate Prentice",
    role: "COO, Slothrop Labs",
    avatar: img("testi-3"),
  },
];

export const workAccordion = [
  {
    title: "The Way We Work",
    text: "One shared engine brings technology, agentic workflows, creative growth and strategy together under a single roof — so nothing gets lost between teams.",
  },
  {
    title: "Getting Easier Solutions",
    text: "We strip complexity out of the build. Clear scopes, fast feedback loops and a relentless focus on the one thing that moves the needle.",
  },
  {
    title: "Working With Passion",
    text: "We only take on companies we'd want to co-found. That obsession is what turns a good launch into a category-defining one.",
  },
  {
    title: "Preparing The Files",
    text: "Hand-off is a craft. Design tokens, documented systems and production-ready assets so your team can move the day we leave.",
  },
];

export const team = [
  { name: "Roger Mexico", role: "Developer", photo: img("team-1") },
  { name: "Katje Borgesius", role: "Animator", photo: img("team-2") },
  { name: "Kirk Prentice", role: "Designer", photo: img("team-3") },
  { name: "Barbara Thompson", role: "Developer", photo: img("team-4") },
  { name: "Stanley J. Morgan", role: "Animator", photo: img("team-5") },
  { name: "Maria Robinson", role: "Designer", photo: img("team-6") },
];

export const portfolioFilters = ["All", "Branding", "Web", "Motion", "Art"];

export type Project = {
  slug: string;
  title: string;
  category: string;
  tag: string;
  excerpt: string;
  description: string;
  cover: string;
  tall?: boolean;
  gallery: string[];
};

// each project gets 6 images from the shared pool, rotated for variety
const gallery = (offset: number) =>
  Array.from({ length: 6 }, (_, i) => pool[(offset + i) % pool.length]);

export const portfolio: Project[] = [
  {
    slug: "art-foundation",
    title: "Art Foundation",
    category: "Art, Digital, Print",
    tag: "Art",
    excerpt: "Identity for a modern arts foundation.",
    description:
      "A complete brand and digital system for a contemporary arts foundation — from the logotype and grid to a living exhibition website that updates itself.",
    cover: img("c-art-foundation"),
    tall: true,
    gallery: gallery(0),
  },
  {
    slug: "arts-groups",
    title: "Arts Groups",
    category: "Branding, Strategy",
    tag: "Branding",
    excerpt: "Uniting a network of creative collectives.",
    description:
      "We built a flexible identity that lets dozens of independent arts groups feel part of one movement without losing their individual voice.",
    cover: img("c-arts-groups"),
    gallery: gallery(1),
  },
  {
    slug: "essential-films",
    title: "Essential Films",
    category: "Motion, Web",
    tag: "Motion",
    excerpt: "A streaming brand for film lovers.",
    description:
      "Positioning, motion language and a cinematic web experience for an independent streaming platform curating essential cinema.",
    cover: img("c-essential-films"),
    gallery: gallery(2),
  },
  {
    slug: "european-movement",
    title: "European Movement",
    category: "Campaign, Print",
    tag: "Branding",
    excerpt: "A continent-wide awareness campaign.",
    description:
      "Concept, art direction and rollout for a cross-border campaign — bold typography and a system that scaled across 12 languages.",
    cover: img("c-european-movement"),
    tall: true,
    gallery: gallery(3),
  },
  {
    slug: "dada-city",
    title: "Dada City",
    category: "Art, Experiential",
    tag: "Art",
    excerpt: "An exhibition that breaks the grid.",
    description:
      "An experimental identity inspired by Dada — intentionally chaotic, endlessly generative, printed on everything from posters to passes.",
    cover: img("c-dada-city"),
    gallery: gallery(4),
  },
  {
    slug: "turbulent-decade",
    title: "Turbulent Decade",
    category: "Editorial, Digital",
    tag: "Web",
    excerpt: "A data-driven history, retold.",
    description:
      "A long-form editorial project turning a turbulent decade of data into an immersive, scroll-driven story.",
    cover: img("c-turbulent-decade"),
    gallery: gallery(5),
  },
  {
    slug: "taking-up-space",
    title: "Taking Up Space",
    category: "Brand, Social",
    tag: "Branding",
    excerpt: "Giving new voices room to grow.",
    description:
      "A social-first brand built to amplify emerging creators — a kinetic identity designed to live and move inside the feed.",
    cover: img("c-taking-up-space"),
    tall: true,
    gallery: gallery(6),
  },
  {
    slug: "world-luminaries",
    title: "World Luminaries",
    category: "Events, Print",
    tag: "Art",
    excerpt: "Celebrating people who light the way.",
    description:
      "Identity and environmental design for an annual awards series honouring the people shaping tomorrow.",
    cover: img("c-world-luminaries"),
    gallery: gallery(7),
  },
  {
    slug: "art-market",
    title: "Art Market",
    category: "Commerce, Web",
    tag: "Web",
    excerpt: "A marketplace for original work.",
    description:
      "Product design and brand for a marketplace connecting independent artists with collectors — trust, craft and discovery built in.",
    cover: img("c-art-market"),
    gallery: gallery(2),
  },
  {
    slug: "nativity-scene",
    title: "Nativity Scene",
    category: "Art, Installation",
    tag: "Art",
    excerpt: "A reimagined seasonal installation.",
    description:
      "Concept and production design for a contemporary public installation that drew record foot traffic across the season.",
    cover: img("c-nativity-scene"),
    gallery: gallery(4),
  },
];
