export type Service = {
  name: string;
  role: string;
  analogy: string;
  youDo: string;
  cost: string;
  color: string;
  /** Not part of class setup: added when the site grows. */
  later?: boolean;
};

export const services: Service[] = [
  {
    name: "GitHub",
    role: "Saves every version of your project",
    analogy: "Like Google Drive version history, but for your website's code.",
    youDo: "Create an account, then paste a short code your AI shows you.",
    cost: "Free",
    color: "#1f1b16",
  },
  {
    name: "Vercel",
    role: "Puts your site on the internet",
    analogy: "Your web host. Every time your AI saves, your live site updates.",
    youDo: "Click “Continue with GitHub”, then approve.",
    cost: "Free to learn · $20/mo for business use",
    color: "#000000",
  },
  {
    name: "Neon",
    role: "Your database",
    analogy: "A spreadsheet your website can read and write: bookings, sign-ups, orders.",
    youDo: "Nothing. Your AI adds it through Vercel.",
    cost: "Free",
    color: "#1f4e46",
  },
  {
    name: "Cloudflare",
    role: "Your domain name & security",
    analogy: "The front door: yourbusiness.com points here, and it keeps the bad bots out.",
    youDo: "Later, when your site grows. Your AI walks you through it.",
    cost: "Free (domains at cost)",
    color: "#c4553b",
    later: true,
  },
  {
    name: "Resend",
    role: "Sends email from your site",
    analogy: "The mail carrier for contact forms, receipts, and confirmations.",
    youDo: "Later, once your domain is connected. Your AI adds it through Vercel.",
    cost: "Free up to 3,000 emails/mo",
    color: "#b88a2e",
    later: true,
  },
];
