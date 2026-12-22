/**
 * Single source of truth for every fact on the site.
 *
 * Honesty rules (PRD §11):
 *  - Nothing here is invented. Anything the owner has not confirmed is the
 *    literal string "TBC" and renders as a visible "to confirm" marker.
 *  - Every project states the owner's real role and status.
 *  - The /review route lists every unconfirmed field so he can clear them in one pass.
 */

export const TBC = "TBC";

export type Link = { label: string; href: string };

export type Project = {
  slug: string;
  name: string;
  objective: string;
  role: string;
  roleNote?: string;
  stack: string[];
  status: string;
  statusKind: "deployed" | "prototype" | "team" | "merged" | "unknown";
  outcome: string;
  links: Link[];
  problem: string;
  approach: string;
  contribution: string;
  result: string;
  changes: string;
  /** radar blip placement, 0-100 in the radar's own space */
  blip: { x: number; y: number };
  featured: boolean;
};

export const profile = {
  name: "Aadi Shah",
  callsign: "EDDIE",
  base: "Pune, India",
  specialisation: "AI",
  training: "Vedam School of Technology",
  graduation: "2029",
  positioning:
    "I build interfaces that hold up under real use: React and TypeScript on the front, the data work behind it, and the last ten percent that most people skip.",
  shortBio:
    "Frontend-leaning full-stack developer in Pune. I study at Vedam School of Technology, I co-founded a small web studio called Kachmo, and I spend most of my free time in other people's open-source codebases, getting pull requests merged. This site is the honest record of that: what I built, what I only helped with, and what is still a prototype.",
  experience: [
    {
      role: "Co-founder",
      org: "Kachmo Studios",
      detail: "Freelance web development. Two people: engineering and delivery.",
      confirmed: true,
    },
  ],
};

export const featured: Project[] = [
  {
    slug: "raillniyojan",
    name: "RailNiyojan",
    objective: "Planning system for railway maintenance blocks.",
    role: "Research, sample data and assumption validation.",
    roleNote:
      "The optimiser and the solver are my teammates' work, not mine. My part was the research that framed the problem and the data the model was tested against.",
    stack: [TBC],
    status: "Smart India Hackathon team project",
    statusKind: "team",
    outcome: TBC,
    links: [],
    problem:
      "Maintenance blocks on a running railway network have to be scheduled without stranding trains, and the constraints are ugly: track sections, timings, and knock-on delays.",
    approach:
      "The team built a planning system that proposes block schedules and scores them against the constraints.",
    contribution:
      "I did the groundwork rather than the algorithm: research into how blocks are actually planned, building the sample data the solver ran on, and checking whether the assumptions the model was making survived contact with that data.",
    result: TBC,
    changes: TBC,
    blip: { x: 34, y: 38 },
    featured: true,
  },
  {
    slug: "dispedge",
    name: "DispEdge",
    objective: "Chargeback decision-support tool built on the Razorpay Disputes API.",
    role: TBC,
    stack: [TBC],
    status: "Razorpay AI Buildathon, Track 02",
    statusKind: "unknown",
    outcome: TBC,
    links: [],
    problem:
      "Every chargeback a merchant receives is a small judgement call: fight it, accept it, or ask for more evidence, usually under time pressure and without a clear record of what worked before.",
    approach:
      "DispEdge reads disputes through the Razorpay Disputes API and puts the decision in front of the merchant with the evidence that supports it.",
    contribution: TBC,
    result: TBC,
    changes: TBC,
    blip: { x: 62, y: 30 },
    featured: true,
  },
  {
    slug: "hsinsitu",
    name: "HSINSITU",
    objective: "Portfolio website for my first freelance client.",
    role: "Design and build, freelance.",
    stack: [TBC],
    status: "Client project",
    statusKind: "deployed",
    outcome: TBC,
    links: [],
    problem:
      "A first freelance client needed a portfolio site that looked like their work rather than a template with their name dropped into it.",
    approach:
      "Designed and built end to end as the studio's first client delivery.",
    contribution: TBC,
    result: TBC,
    changes: TBC,
    blip: { x: 48, y: 62 },
    featured: true,
  },
  {
    slug: "kubestellar-thanos-card",
    name: "KubeStellar Console: Thanos card",
    objective: "A status card that gives Thanos metrics a home in the KubeStellar console.",
    role: "Contributor. I built the card and opened the pull request.",
    stack: ["React", "TypeScript", "Kubernetes", "Thanos"],
    status: "Merged",
    statusKind: "merged",
    outcome: "Six files, reviewed and merged into the console's main branch.",
    links: [
      { label: "Pull request #1447", href: "https://github.com/kubestellar/console/pull/1447" },
    ],
    problem:
      "The console had no way to show Thanos metrics, so a whole category of cluster health was invisible from the dashboard.",
    approach:
      "Build it the way every other card in that registry is built: the same lazy-loading, the same registration path, the same modal for adding it to a dashboard.",
    contribution:
      "The card itself: loading and error states, demo data for the empty case, and the Add-card modal wired into the existing registry.",
    result: "Merged as kubestellar/console#1447, six files changed, reviewed by a maintainer.",
    changes:
      "With more time I would have added unit tests around the error states rather than relying on manual checks.",
    blip: { x: 72, y: 58 },
    featured: false,
  },
];

export type OpenSourceEntry = {
  project: string;
  what: string;
  reference: string;
  href?: string;
  status: "merged" | "open" | "in review" | "unknown";
  confirmed: boolean;
};

export const openSource: OpenSourceEntry[] = [
  {
    project: "KubeStellar",
    what: "Thanos metrics status card for the console.",
    reference: "kubestellar/console#1447",
    href: "https://github.com/kubestellar/console/pull/1447",
    status: "merged",
    confirmed: true,
  },
  {
    project: "KubeStellar",
    what: "Documentation fixes.",
    reference: "kubestellar/docs#648, #623",
    href: "https://github.com/kubestellar/docs/pull/648",
    status: "merged",
    confirmed: true,
  },
  {
    project: "KubeStellar",
    what: "Shared UI changes.",
    reference: "kubestellar/ui#2394",
    href: "https://github.com/kubestellar/ui/pull/2394",
    status: "merged",
    confirmed: true,
  },
  {
    project: "KubeStellar",
    what: "Marketplace catalogue entry.",
    reference: "kubestellar/console-marketplace#86",
    href: "https://github.com/kubestellar/console-marketplace/pull/86",
    status: "merged",
    confirmed: true,
  },
  {
    project: "OpenKruise",
    what: "Workloads fix in the CNCF project.",
    reference: "openkruise/kruise#2303",
    href: "https://github.com/openkruise/kruise/pull/2303",
    status: "merged",
    confirmed: true,
  },
  {
    project: "Volcano",
    what: "Contribution to the CNCF batch scheduler.",
    reference: TBC,
    status: "unknown",
    confirmed: false,
  },
];

export const stackGroups = [
  {
    id: "front",
    label: "Airframe",
    caption: "What the thing you click is made of",
    items: ["React", "TypeScript", "Next.js", "Tailwind CSS"],
  },
  {
    id: "systems",
    label: "Avionics",
    caption: "What runs underneath it",
    items: ["Java", "Node", "Postgres"],
  },
  {
    id: "ship",
    label: "Ground crew",
    caption: "How it gets to the runway",
    items: ["Sanity CMS", "Vercel", "Git and GitHub"],
  },
];

export const contact = {
  email: "aadishah132@gmail.com",
  github: "https://github.com/AAdIprog",
  linkedin: TBC,
  resume: TBC,
};

/** Every unconfirmed field, for /review. Kept in sync by hand with the data above. */
export const openQuestions = [
  "RailNiyojan: what the outcome was, what stack the team used, whether it is public, and a link.",
  "DispEdge: your role, whether it is built, a prototype or still a PRD, the stack, and a link.",
  "HSINSITU: the live link and a one-line description of what you delivered.",
  "Volcano: the pull request or issue link, so it can stop saying TBC.",
  "LinkedIn URL and a resume PDF, or say to drop both from the contact page.",
  "Which GitHub contributions you want on the featured list.",
  "Custom domain, and whether the contact form should post anywhere real or just open mail.",
];
