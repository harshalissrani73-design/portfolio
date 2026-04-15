import type { CaseStudy } from "@/types/api";

export const caseStudies: CaseStudy[] = [
  {
    slug: "popup-revenue-sprint",
    title: "\u20B960K Pop-Up Revenue Project",
    category: "Growth Launch",
    summary:
      "A high-speed food pop-up launched and optimized over three days, turning strong positioning and on-ground execution into immediate revenue.",
    challenge:
      "The venture needed to stand out in a crowded college fest environment, drive demand quickly, and protect margin while operating in real time.",
    strategy: [
      "Position the brand with a sharp, premium-yet-approachable identity.",
      "Create pre-launch hype through Instagram storytelling and scarcity messaging.",
      "Use fast pricing and packaging decisions to preserve margin without losing conversion."
    ],
    execution: [
      "Developed the visual identity and launch narrative.",
      "Ran hype-building social content before the event.",
      "Managed live customer flow, offer framing, and real-time decision making during the pop-up."
    ],
    tools: ["Instagram", "Canva", "On-ground sales ops", "Pricing strategy"],
    outcomes: [
      { label: "Revenue", value: "\u20B960K" },
      { label: "Duration", value: "3 Days" },
      { label: "Net Profit Margin", value: "25%" }
    ],
    quote:
      "This project proved that strong brand framing plus operational agility can create demand almost instantly."
  },
  {
    slug: "b2b-revops-system",
    title: "B2B RevOps System",
    category: "Revenue Operations",
    summary:
      "A lean operating system for a wholesale business that connected research, sales visibility, and WhatsApp-based follow-up into one repeatable loop.",
    challenge:
      "The business lacked a unified way to understand customer behavior, track sales patterns, and follow up consistently enough to scale acquisition.",
    strategy: [
      "Build customer insight capture before optimizing tactics.",
      "Create a clear sales and margin view that exposed high-performing segments.",
      "Introduce structured follow-up automation to reduce leakage."
    ],
    execution: [
      "Ran a 120-participant survey to map demand signals and buyer behavior.",
      "Created reporting workflows in Google Sheets for sales and margin visibility.",
      "Designed WhatsApp automation flows that improved speed and consistency in outreach."
    ],
    tools: ["Google Sheets", "WhatsApp automation", "Survey design", "Sales analysis"],
    outcomes: [
      { label: "Research Base", value: "120 Participants" },
      { label: "Market", value: "B2B Wholesale" },
      { label: "Result", value: "Stronger acquisition system" }
    ],
    quote:
      "The real win was not one campaign. It was giving the business a repeatable system for learning, acting, and closing."
  },
  {
    slug: "automation-growth-lift",
    title: "17% Customer Growth via Automation",
    category: "Lifecycle Automation",
    summary:
      "An automation-led growth initiative that combined customer research, message sequencing, and operational follow-through to drive measurable lift.",
    challenge:
      "Acquisition was inconsistent because follow-up lacked structure and the business had limited visibility into what customers responded to.",
    strategy: [
      "Use research to identify the right messaging triggers.",
      "Translate those insights into a lightweight automation system.",
      "Measure growth through operational metrics instead of vanity engagement."
    ],
    execution: [
      "Mapped intent signals from survey and sales feedback.",
      "Structured acquisition messaging for faster, more relevant follow-up.",
      "Tracked performance against customer growth outcomes."
    ],
    tools: ["Research synthesis", "Message sequencing", "Automation workflows", "Performance tracking"],
    outcomes: [
      { label: "Customer Growth", value: "17%" },
      { label: "Approach", value: "Automation-led" },
      { label: "Focus", value: "Acquisition efficiency" }
    ],
    quote:
      "Automation worked because it was built on customer understanding, not because it was automated."
  }
];
