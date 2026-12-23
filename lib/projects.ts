export type Category = "Web" | "Mobile" | "Dashboard";

/** One improvement in everyday words: what it is, and what it means for people. */
export type Result = { title: string; text: string };

export type Project = {
  id: string;
  title: string;
  /** One line shown under the book. */
  kind: string;
  categories: Category[];
  summary: string;
  /** Printed on the first page of the opened book. */
  page: string;
  /** Screenshot on the first page. */
  image: string;
  imageShape: "wide" | "phone";
  facts: { label: string; value: string }[];
  results: Result[];
  links: { label: string; href: string }[];
  /** Shown instead of links when there is nothing public to open. */
  note?: string;
  /** Book colours: spine and endpaper. */
  spine: string;
  endpaper: string;
};

const solo = "Research, UI/UX and front-end build";

export const projects: Project[] = [
  {
    id: "takaful-web",
    title: "Takaful Web",
    kind: "Website, quote and member portal",
    categories: ["Web"],
    summary:
      "A UK home cover service where members share one pool of money, and claims are paid from it. I made that idea simple to understand.",
    page: "Home cover that is easy to understand.",
    image: "/work/takaful-web-desktop.webp",
    imageShape: "wide",
    facts: [
      { label: "Role", value: solo },
      { label: "Made with", value: "Next.js, with AI help" },
      { label: "Year", value: "2026" },
      { label: "Status", value: "Working prototype" },
    ],
    results: [
      { title: "Simple words first", text: "Members read how the shared money pool works before they see any charts." },
      { title: "The right price", text: "A shared payment link now shows the same price as the quote." },
    ],
    links: [
      { label: "Read case study", href: "https://takaful-web-and-get-quote.wasmer.app/case-study/" },
      { label: "Open prototype", href: "https://takaful-web-and-get-quote.wasmer.app/" },
    ],
    spine: "#0A7A4F",
    endpaper: "#F08FA6",
  },
  {
    id: "takaful-dashboard",
    title: "Takaful Dashboard",
    kind: "Staff dashboards for four roles",
    categories: ["Dashboard"],
    summary:
      "Four roles run a UK home cover service. I redesigned their dashboards so a claim moves from review to payment without getting lost.",
    page: "Everyone sees what to do next.",
    image: "/work/takaful-dashboard-desktop.webp",
    imageShape: "wide",
    facts: [
      { label: "Role", value: solo },
      { label: "Made with", value: "Next.js, Claude Code" },
      { label: "Year", value: "2026" },
      { label: "Status", value: "Working prototype" },
    ],
    results: [
      { title: "Only your own work", text: "Claim handlers see the claims waiting for them, not everyone’s." },
      { title: "Safer big payments", text: "Payouts over £10,000 now need two different people." },
    ],
    links: [
      { label: "Read case study", href: "https://takaful-dashboard.wasmer.app/case-study/" },
      { label: "Open prototype", href: "https://takaful-dashboard.wasmer.app/" },
    ],
    spine: "#0A271E",
    endpaper: "#F3A53C",
  },
  {
    id: "ic-streaming",
    title: "IC Streaming",
    kind: "Streaming website for Islam Channel",
    categories: ["Web"],
    summary:
      "A redesign of a Muslim broadcaster’s streaming site, so what a viewer came for is visible before they have to hunt for it.",
    page: "Watch, pray and give, all easy to find.",
    image: "/work/ic-streaming-desktop.webp",
    imageShape: "wide",
    facts: [
      { label: "Role", value: solo },
      { label: "Made with", value: "Figma, Claude Code" },
      { label: "Year", value: "2026" },
      { label: "Status", value: "Working prototype" },
    ],
    results: [
      { title: "Prayer times right away", text: "You see them as soon as you arrive. The old site asked for your location first." },
      { title: "Quicker sign-up", text: "There is less to fill in before you can start." },
    ],
    links: [
      { label: "Read case study", href: "https://ic-streaming.wasmer.app/case-study/" },
      { label: "Open prototype", href: "https://ic-streaming.wasmer.app/" },
    ],
    spine: "#CF9705",
    endpaper: "#8C2338",
  },
  {
    id: "ic-mobile",
    title: "IC Mobile App",
    kind: "Mobile app for Islam Channel",
    categories: ["Mobile"],
    summary:
      "A mobile app for a Muslim broadcaster, so what a viewer came for is on screen before they have to hunt for it.",
    page: "Everything you need, close to your thumb.",
    image: "/work/ic-mobile-phone-2.webp",
    imageShape: "phone",
    facts: [
      { label: "Role", value: solo },
      { label: "Made with", value: "Claude Code" },
      { label: "Year", value: "2026" },
      { label: "Status", value: "Working prototype" },
    ],
    results: [
      { title: "Prayer times right away", text: "The next prayer is at the top of the home screen." },
      { title: "Easier for blind users", text: "Screen readers can now read out every button on the home screen." },
    ],
    links: [
      { label: "Read case study", href: "https://ic-streaming-mobile-app.wasmer.app/case-study/" },
      { label: "Open prototype", href: "https://ic-streaming-mobile-app.wasmer.app/" },
    ],
    spine: "#251738",
    endpaper: "#F7B80F",
  },
  {
    id: "rightgive",
    title: "RightGive",
    kind: "Donation platform redesign",
    categories: ["Web"],
    summary:
      "A redesign of a UK platform for Muslim giving, so a donor always knows what they are giving, to whom and what happens next.",
    page: "Give, and know exactly what you pay.",
    image: "/work/rightgive-desktop.webp",
    imageShape: "wide",
    facts: [
      { label: "Role", value: solo },
      { label: "Made with", value: "Figma, Claude Code" },
      { label: "Year", value: "2026" },
      { label: "Status", value: "Working prototype" },
    ],
    results: [
      { title: "No account needed", text: "Donors can pay without a sign-up pop-up getting in the way." },
      { title: "The full cost is clear", text: "The tip and the card fee are shown before you pay." },
    ],
    links: [
      { label: "Read case study", href: "https://rightgive.wasmer.app/case-study/?v=a43bf8d" },
      { label: "Open prototype", href: "https://rightgive.wasmer.app/" },
    ],
    spine: "#AAB534",
    endpaper: "#0C7A47",
  },
  {
    id: "nexumus",
    title: "Nexumus",
    kind: "AI regulatory and lobbying platform",
    categories: ["Dashboard"],
    summary:
      "A dashboard for an AI regulatory and lobbying platform. It brings clients, companies, projects and documents into one workspace.",
    page: "Clients, companies, projects and documents in one workspace.",
    image: "/work/nexumus.webp",
    imageShape: "wide",
    facts: [{ label: "Work", value: "UX case study, dashboard" }],
    results: [],
    links: [
      { label: "View on Behance", href: "https://www.behance.net/gallery/164624231/AI-Regulatory-Lobbying-Platform" },
    ],
    spine: "#141E47",
    endpaper: "#F0A58F",
  },
  {
    id: "mergers-united",
    title: "Mergers United",
    kind: "Business acquisition marketplace",
    categories: ["Web", "Dashboard"],
    summary:
      "A business acquisition and marketplace platform, covering the website, the marketplace and the dashboard behind it.",
    page: "One platform for listings, deals and investors.",
    image: "/work/mergers-united.webp",
    imageShape: "wide",
    facts: [
      { label: "Role", value: "Product designer" },
      { label: "Work", value: "Website, marketplace, dashboard" },
    ],
    results: [],
    links: [{ label: "View on Behance", href: "https://www.behance.net/gallery/157031511/Mergers-United" }],
    spine: "#1E30A6",
    endpaper: "#EF7A4C",
  },
  {
    id: "hezli-app",
    title: "Hezli Mobile App",
    kind: "Transport and moving app",
    categories: ["Mobile"],
    summary:
      "The mobile app for Hezli, a transport and moving service. Customers choose a pickup address, a date and the kind of help they need. Designed in French and Arabic.",
    page: "Pickup address, date, and how much help you need.",
    image: "/work/hezli-app.webp",
    imageShape: "wide",
    facts: [
      { label: "Work", value: "UX case study, mobile app" },
      { label: "Languages", value: "French, Arabic" },
    ],
    results: [],
    links: [{ label: "View on Behance", href: "https://www.behance.net/gallery/179002389/Hezli-Mobile-App" }],
    spine: "#D6A20C",
    endpaper: "#2F57C9",
  },
  {
    id: "hezli-dashboard",
    title: "Hezli Dashboard",
    kind: "Operations dashboard",
    categories: ["Dashboard"],
    summary: "The dashboard behind Hezli, the transport and moving service.",
    page: "The dashboard behind the Hezli service.",
    image: "/work/hezli-dashboard.webp",
    imageShape: "wide",
    facts: [{ label: "Work", value: "UX case study, dashboard" }],
    results: [],
    links: [{ label: "View on Behance", href: "https://www.behance.net/gallery/179002325/Hezli-Dashboard" }],
    spine: "#18161F",
    endpaper: "#D5432C",
  },
  {
    id: "hezli-website",
    title: "Hezli Website",
    kind: "Transport and moving website",
    categories: ["Web"],
    summary: "The public website for Hezli. It explains how the service works and lets people start a booking from the first screen.",
    page: "Start a booking from the first screen.",
    image: "/work/hezli-website.webp",
    imageShape: "wide",
    facts: [{ label: "Work", value: "UX case study, website" }],
    results: [],
    links: [{ label: "View on Behance", href: "https://www.behance.net/gallery/179001987/Hezli-Website" }],
    spine: "#D8C9A8",
    endpaper: "#FFC61A",
  },
  {
    id: "sheelni",
    title: "Sheelni",
    kind: "Transport and logistics platform",
    categories: ["Web", "Mobile"],
    summary:
      "Web and mobile design for a transport and logistics service, from setting a pickup point on the map to delivery.",
    page: "Set a pickup point on the map, and go.",
    image: "/work/sheelni.webp",
    imageShape: "wide",
    facts: [{ label: "Work", value: "Web design, mobile design" }],
    results: [],
    links: [],
    note: "Only selected screens are shown. The full project is private to the client.",
    spine: "#C25E12",
    endpaper: "#15356A",
  },
  {
    id: "true-gaming",
    title: "True Gaming",
    kind: "Gaming news app in Arabic",
    categories: ["Mobile"],
    summary: "A mobile app for True Gaming, designed in Arabic. Readers follow gaming news, reviews and video, and save what they like.",
    page: "Gaming news, reviews and video, right to left.",
    image: "/work/true-gaming.webp",
    imageShape: "wide",
    facts: [
      { label: "Work", value: "UX case study, mobile app" },
      { label: "Language", value: "Arabic" },
    ],
    results: [],
    links: [
      { label: "View on Behance", href: "https://www.behance.net/gallery/179001099/True-Gaming-Mobile-App-Case-Study" },
    ],
    spine: "#AB2620",
    endpaper: "#F7B80F",
  },
  {
    id: "4wardly",
    title: "4Wardly",
    kind: "Message forwarding app",
    categories: ["Mobile"],
    summary: "A mobile app that makes it easy to forward messages to several people at once. Designed in English and Arabic.",
    page: "One message, several recipients.",
    image: "/work/4wardly.webp",
    imageShape: "wide",
    facts: [
      { label: "Work", value: "UX case study, mobile app" },
      { label: "Languages", value: "English, Arabic" },
    ],
    results: [],
    links: [{ label: "View on Behance", href: "https://www.behance.net/gallery/178394173/4wardly-Case-Study" }],
    spine: "#2C66BC",
    endpaper: "#F6ECD6",
  },
];

export const cover = (id: string) => `/covers/${id}.webp`;
