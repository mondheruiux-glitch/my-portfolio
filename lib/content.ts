export const site = {
  name: "Mondher Hentati",
  email: "mondheruiux@gmail.com",
  phone: "+216 21 062 000",
  linkedin: "https://www.linkedin.com/in/mondher-hentati/",
  /** Exported from the Google Doc 1eN3zRXoq6qSvg2sDPqnA57DwFedpIRr6-bdpGiGu_v4. Export it again after editing the doc. */
  cv: `/Mondher-Hentati-CV.pdf?v=${process.env.NEXT_PUBLIC_CV_VERSION}`,
  /** Paste the full Calendly event link here to show a "Book a call" button. */
  calendly: null as string | null,
};

export const about = [
  "Hello! I’m Mondher Hentati, a senior UX/UI and product designer driven by a passion for intuitive experiences and captivating visuals. I thrive in the world of digital design, where storytelling meets strategy and aesthetics meet function.",
  "My journey into design started with a love for visual creativity and evolved into a dedication to solving real user problems through thoughtful design. I approach every project with empathy and precision, seeking not only to make things look good but to feel right for the people who use them.",
  "Whether it’s wireframing a new product in Figma, crafting sleek interfaces in Framer, building working prototypes with Claude Code, or adding that final polish in Photoshop, I bring a blend of artistry and purpose to everything I create. My goal is to design not just for users, but with them in mind.",
];

/** How AI fits into the work. Keep "who decides" and "what Claude does" clearly apart. */
export const withClaude = {
  intro:
    "I use Claude Code, an AI tool by Anthropic, to improve my workflow. It speeds up the building, so I have more time for the design and the people who will use it. I follow the progress of AI closely and keep learning, because I believe it is the future of design.",
  steps: [
    { name: "I research and design", text: "I study the problem, plan how everything should work and create the look. These decisions are mine." },
    { name: "Claude helps me build", text: "It helps me turn the design into a working website or app, so you can click through real screens early." },
    { name: "I test and improve", text: "I check it on phone and desktop, fix what is unclear and polish the details." },
  ],
};

export const services = [
  {
    name: "Website design and development",
    description:
      "Beautiful, user-friendly websites that guide visitors towards an action, whether that is buying, signing up or getting in touch. It starts with understanding your audience, then clear navigation and clear calls to action. I use Claude AI to build it faster.",
  },
  {
    name: "Landing page design",
    description:
      "Landing pages focused on one marketing goal. Strong headlines and visuals, a clear value proposition, and calls to action and forms that turn visitors into leads or customers.",
  },
  {
    name: "E-commerce design",
    description:
      "Online stores that show products well and make them easy to browse, find and buy. Clear product information, intuitive navigation, secure payment and a short checkout.",
  },
  {
    name: "Website prototyping",
    description:
      "See your website working before development begins. I build interactive prototypes with Framer and Claude Code, so you can test the flow and gather feedback before any code is written.",
  },
  {
    name: "Responsive design",
    description:
      "Your website adapts to every screen, from desktop computers to tablets and phones, so it looks right and works properly for every visitor.",
  },
  {
    name: "CMS integration",
    description:
      "Update content, add pages and manage images yourself, without coding. I integrate popular platforms like WordPress into your website, so you stay in control.",
  },
  {
    name: "Brand identity design",
    description:
      "A cohesive identity that goes beyond the website: logo, colour palette, fonts and design style. The same memorable brand on every platform, so people recognise and trust it.",
  },
  {
    name: "Design system creation",
    description:
      "A library of reusable components, patterns and code snippets that keeps design consistent, speeds up development and helps your team build new screens that fit.",
  },
  {
    name: "UX research and testing",
    description:
      "User research and usability testing to understand what your audience needs and where they struggle. The findings go straight back into the design.",
  },
];

/** Spine colours are chosen so the text on them passes WCAG AA. */
export const stack = [
  { name: "Claude Code", logo: "claude-code.svg", bg: "#D97757", fg: "#141414", text: "My AI partner. I make the design decisions, and Claude helps me turn them into working websites and apps, faster." },
  { name: "Framer", logo: "framer.svg", bg: "#0B5CFF", fg: "#FFFFFF", text: "Framer revolutionizes my web design workflow. It’s a visual playground where I can craft interactive websites without getting bogged down in complex code." },
  { name: "Figma", logo: "figma.svg", bg: "#1E1E1E", fg: "#FFFFFF", text: "My collaborative design platform of choice. I work with team members and clients in one file, with real-time feedback and quick iterations." },
  { name: "Notion", logo: "notion.svg", bg: "#FFFFFF", fg: "#141414", text: "Keeps my projects organized. Project management, task tracking and documentation, from design notes to timelines, in one place." },
  { name: "Photoshop", logo: "photoshop.svg", bg: "#CFE6FF", fg: "#0B2540", text: "For refining visuals, editing images and creating custom design elements. Perfect for polishing mockups and adding artistic detail." },
  { name: "Midjourney", logo: "midjourney.svg", bg: "#E4DCC8", fg: "#141414", text: "Helps me explore visual ideas, build moodboards and test design directions quickly." },
  { name: "Slack", logo: "slack.svg", bg: "#4A154B", fg: "#FFFFFF", text: "The cornerstone of my collaborative workflow, where teams exchange ideas, share files and give feedback in real time." },
  { name: "ChatGPT", logo: "chatgpt.svg", bg: "#D5EBE3", fg: "#0E3B2E", text: "My assistant for content ideas, copywriting and problem-solving." },
  { name: "Creative Cloud", logo: "creative-cloud.svg", bg: "#FFD9D3", fg: "#5A0B0B", text: "The backbone of my design workflow. I move between Photoshop and Illustrator while everything stays synced and ready for the next iteration." },
  { name: "Discord", logo: "discord.svg", bg: "#DDE0FF", fg: "#1D2370", text: "Where I connect with design communities, share work and keep up with tools like Midjourney." },
  { name: "Google AI", logo: "google-ai.svg", bg: "#F9D66B", fg: "#141414", text: "Where I explore new research, experiment with powerful models and bring smart solutions into my projects." },
  { name: "Antigravity", logo: "antigravity.webp", bg: "#141414", fg: "#FFFFFF", text: "Where I experiment with bold concepts, prototype quickly and turn ideas into immersive digital experiences." },
];

export const testimonials = [
  {
    name: "Asma Labidi",
    role: "CEO of SKINIMALIST",
    quote:
      "Working with Mondher was an absolute game-changer. Their designs not only looked stunning but were incredibly intuitive and aligned perfectly with our users’ needs. They brought our product to life with a clear sense of purpose and empathy. Always responsive, creative, and detail-oriented, an invaluable asset to any team.",
  },
  {
    name: "Mouadh Mkadmi",
    role: "Co-Founder and CTO of Horizon Ed.",
    quote:
      "What impressed me most was Mondher’s ability to transform vague ideas into clean, user-friendly designs that made our platform stand out. Their mastery of Figma and visual sense helped speed up our product development significantly. Clients love the new look, and so do we!",
  },
  {
    name: "Maya El Menzli",
    role: "",
    quote:
      "From the first brainstorm to final delivery, Mondher brought passion and clarity to every design decision. Their work on our learning platform’s interface elevated the user experience and aligned perfectly with our branding. A creative mind with a strategic approach. Highly recommended!",
  },
];
