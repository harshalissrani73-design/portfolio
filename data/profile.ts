import type { SimpleCardItem, SkillGroup, Stat } from "@/types/api";

export const heroQuote = "I engineer growth for brands \u2014 not just campaigns.";

export const profile = {
  name: "Harshal Issrani",
  role: "Marketing Strategist & Revenue Operations Specialist",
  location: "Pune, Maharashtra, India",
  email: "harshalissrani.wk@gmail.com",
  linkedin: "https://www.linkedin.com/in/harshal21153",
  intro:
    "I blend brand strategy, operational rigor, and automation thinking to create growth systems that perform long after launch day.",
  positioning:
    "From customer acquisition systems to revenue-focused campaign design, I work where marketing, operations, and measurable growth meet.",
  about:
    "I am a BBA Marketing graduate who has built a reputation for combining creative judgment with disciplined execution. My work sits at the intersection of positioning, process, and performance.",
  philosophy: [
    "Growth is engineered through systems, not guesswork.",
    "Brand and revenue operations should reinforce each other instead of competing for attention.",
    "The best campaigns become repeatable assets because the backend process is as intentional as the front-end story."
  ],
  principles: [
    {
      title: "Strategy With Commercial Gravity",
      body: "Every recommendation needs a path to revenue, not just a slide-worthy concept."
    },
    {
      title: "Systems Over Shortcuts",
      body: "Automation, tracking, and feedback loops turn one-off wins into compounding growth."
    },
    {
      title: "Clarity Creates Momentum",
      body: "When the message, metric, and motion are aligned, teams move faster and customers convert sooner."
    }
  ]
};

export const featuredStats: Stat[] = [
  {
    label: "Revenue Generated",
    value: "\u20B960K",
    detail: "Pop-up venture revenue delivered in a 72-hour window."
  },
  {
    label: "Customer Growth",
    value: "17%",
    detail: "Lift achieved through automation and research-backed engagement."
  },
  {
    label: "Research Participants",
    value: "120+",
    detail: "Customer insights gathered to shape conversion strategy."
  }
];

export const careerHighlights = [
  "Built a pop-up brand that generated \u20B960,000 in three days while maintaining a 25% profit margin.",
  "Designed a B2B RevOps operating rhythm with research, reporting, and messaging workflows.",
  "Improved customer growth by 17% through automation-led acquisition experiments."
];

export const skillsGroups: SkillGroup[] = [
  {
    title: "Marketing Strategy",
    description: "Commercial positioning, campaign architecture, and growth planning rooted in customer behavior.",
    items: [
      { name: "Digital Marketing & SEM", level: "Advanced / Certified" },
      { name: "Brand Strategy & Communication", level: "Advanced" },
      { name: "Consumer Research & Insights", level: "Advanced" },
      { name: "Campaign Strategy & Analysis", level: "Proficient" }
    ]
  },
  {
    title: "Tools & Platforms",
    description: "Execution tools used to launch, track, and optimize growth systems without operational drag.",
    items: [
      { name: "Meta Ads & Social Media", level: "Certified" },
      { name: "Google Analytics & Ads", level: "Certified" },
      { name: "Google Sheets & Data Systems", level: "Proficient" },
      { name: "Canva & Visual Design", level: "Proficient" }
    ]
  },
  {
    title: "Revenue Operations",
    description: "Operational thinking across reporting, follow-up design, pricing, and commercial decision-making.",
    items: [
      { name: "Sales & Margin Analysis", level: "Proficient" },
      { name: "Pricing Strategy", level: "Proficient" },
      { name: "WhatsApp Automation", level: "Hands-on" },
      { name: "Leadership & Team Collaboration", level: "Strong" }
    ]
  }
];

export const certifications: SimpleCardItem[] = [
  {
    title: "Google Digital Marketing & E-commerce",
    body: "Issued February 2024. Built around measurement, ecommerce foundations, and practical digital growth workflows."
  },
  {
    title: "Meta Social Media Management",
    body: "Issued September 2024. Focused on platform strategy, creative testing, and audience-led campaign execution."
  }
];

export const interests: SimpleCardItem[] = [
  {
    title: "Streetwear & Fashion Culture",
    body: "Studying how brands create cultural demand, engineer hype, and turn design into commercial energy."
  },
  {
    title: "Visual Branding & Design",
    body: "Exploring how aesthetic systems influence perceived value and conversion behavior."
  },
  {
    title: "Consumer Psychology",
    body: "Understanding why people buy, hesitate, and respond to framing, pricing, and story."
  },
  {
    title: "Fashion Marketing Trends",
    body: "Tracking how modern fashion and lifestyle brands engage younger audiences without losing identity."
  }
];
