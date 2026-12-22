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
    stack: ["Next.js", "React", "TypeScript", "FastAPI", "OR-Tools", "Postgres"],
    status: "Smart India Hackathon",
    statusKind: "team",
    outcome: "Reached the second round at Smart India Hackathon; not shortlisted for the offline finals.",
    links: [{ label: "Team repository", href: "https://github.com/cynox-66/Aavart" }],
    problem:
      "Maintenance blocks on a running railway network have to be scheduled without stranding trains, and the constraints are ugly: track sections, timings, and knock-on delays.",
    approach:
      "The team built a planning system that proposes block schedules and scores them against the constraints: OR-Tools solving behind a FastAPI service, a Next.js interface on top of it.",
    contribution:
      "I did the groundwork rather than the algorithm: research into how blocks are actually planned, building the sample data the solver ran on, and checking whether the assumptions the model was making survived contact with that data.",
    result:
      "We got through to the second round at Smart India Hackathon and were not shortlisted for the offline finals.",
    changes: TBC,
    blip: { x: 34, y: 38 },
    featured: true,
  },
  {
    slug: "hsinsitu",
    name: "HSINSITU",
    objective: "A client site with its own CMS, so the client changes anything on the page without touching code.",
    role: "Design, build and the CMS, freelance.",
    stack: ["React 19", "Vite", "tRPC", "Express", "Supabase"],
    status: "Client project",
    statusKind: "deployed",
    outcome: "Delivered with a custom CMS the client runs themselves.",
    links: [],
    problem:
      "The client needed their own site, and needed to keep changing it after launch without coming back to me for every line of copy, every image and every section.",
    approach:
      "The site renders from data rather than hard-coded sections. Every section of every page is one row in a single table, and an admin panel writes those rows.",
    contribution:
      "The CMS. A page_content table holds every section of every page as one row: page, section, title, subtitle, body, image, button text, link, and a draft or published flag. An admin panel at /admin edits those rows, with separate tables for projects, services and testimonials. React 19 and Vite on the front, Express over tRPC behind it, Supabase for Postgres, auth and image storage.",
    result:
      "Content is added, removed or rewritten from /admin and published from there. The client changes the site without touching code and without me.",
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
    changes: TBC,
    blip: { x: 72, y: 58 },
    featured: false,
  },
];

export type OpenSourceEntry = {
  /** what the pull request changed, in plain words */
  what: string;
  /** repository name inside the project */
  repo: string;
  pr: number;
  href: string;
  /** merge date, ISO, rendered as e.g. 26 Feb 2026 */
  merged: string;
  /** the ones linked on the page */
  highlight?: boolean;
};

export type OpenSourceProject = {
  project: string;
  href: string;
  entries: OpenSourceEntry[];
};

export const openSource: OpenSourceProject[] = [
  {
    project: "KubeStellar",
    href: "https://github.com/kubestellar",
    entries: [
      {
        what: "A Thanos monitoring status card for the console.",
        repo: "console",
        pr: 1447,
        href: "https://github.com/kubestellar/console/pull/1447",
        highlight: true,
        merged: "2026-02-26",
      },
      {
        what: "Removed the placeholder fields from that card's marketplace preset.",
        repo: "console-marketplace",
        pr: 86,
        href: "https://github.com/kubestellar/console-marketplace/pull/86",
        merged: "2026-02-26",
      },
      {
        what: "Edge styles now update when the theme toggles in the WECS topology view.",
        repo: "ui",
        pr: 2394,
        href: "https://github.com/kubestellar/ui/pull/2394",
        merged: "2026-02-26",
      },
      {
        what: "Japanese translations for the docs, and pulled the hardcoded strings out so they could be translated.",
        repo: "docs",
        pr: 648,
        href: "https://github.com/kubestellar/docs/pull/648",
        highlight: true,
        merged: "2026-01-14",
      },
      {
        what: "The same pass for Italian.",
        repo: "docs",
        pr: 623,
        href: "https://github.com/kubestellar/docs/pull/623",
        merged: "2026-01-14",
      },
    ],
  },
  {
    project: "omegaUp",
    href: "https://github.com/omegaup/omegaup",
    entries: [
      {
        what: "Assignment deadline and an overdue badge in the student assignment card.",
        repo: "omegaup",
        pr: 9522,
        href: "https://github.com/omegaup/omegaup/pull/9522",
        highlight: true,
        merged: "2026-03-16",
      },
      {
        what: "Data validation and JSON exception handling in the problem aggregation endpoint.",
        repo: "omegaup",
        pr: 9511,
        href: "https://github.com/omegaup/omegaup/pull/9511",
        merged: "2026-03-18",
      },
      {
        what: "Removed duplicate polling intervals in the Arena.",
        repo: "omegaup",
        pr: 9507,
        href: "https://github.com/omegaup/omegaup/pull/9507",
        merged: "2026-03-18",
      },
      {
        what: "Fixed the Docker dev environment when .my.cnf is missing for non-Ubuntu users.",
        repo: "omegaup",
        pr: 9490,
        href: "https://github.com/omegaup/omegaup/pull/9490",
        merged: "2026-03-11",
      },
    ],
  },
  {
    project: "LLM Sanitizer",
    href: "https://github.com/mrhapile/LLM-Sanitizer-openenv",
    entries: [
      {
        what: "Aligned the LLM prompt with the grader, and added retry logic for 422 responses.",
        repo: "LLM-Sanitizer-openenv",
        pr: 13,
        href: "https://github.com/mrhapile/LLM-Sanitizer-openenv/pull/13",
        highlight: true,
        merged: "2026-04-03",
      },
      {
        what: "Expanded the evaluation dataset to 210 samples.",
        repo: "LLM-Sanitizer-openenv",
        pr: 11,
        href: "https://github.com/mrhapile/LLM-Sanitizer-openenv/pull/11",
        merged: "2026-04-03",
      },
    ],
  },
  {
    project: "OpenKruise",
    href: "https://github.com/openkruise/kruise",
    entries: [
      {
        what: "Added a liveness probe to the manager manifest.",
        repo: "kruise",
        pr: 2303,
        href: "https://github.com/openkruise/kruise/pull/2303",
        highlight: true,
        merged: "2026-01-21",
      },
    ],
  },
  {
    project: "Innovedam 2026",
    href: "https://github.com/cynox-66/Team-SPD",
    entries: [
      {
        what: "Integrated frontend: the 3D landing hero, service map readability, and a pass over the codebase map.",
        repo: "Team-SPD",
        pr: 15,
        href: "https://github.com/cynox-66/Team-SPD/pull/15",
        merged: "2026-11-29",
      },
    ],
  },
];

export const stackGroups = [
  {
    id: "front",
    label: "Airframe",
    caption: "What the thing you click is made of",
    items: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS", "MUI", "HTML5", "CSS3", "Vite"],
  },
  {
    id: "systems",
    label: "Avionics",
    caption: "What runs underneath it",
    items: ["Node.js", "Express", "REST APIs", "WebSocket", "Python", "Java", "Go", "Rust", "PostgreSQL", "MongoDB", "Firebase", "Electron"],
  },
  {
    id: "ship",
    label: "Ground crew",
    caption: "How it gets to the runway",
    items: ["Docker", "Kubernetes", "GitHub Actions", "Prometheus", "Grafana", "Linux", "Bash", "Nginx", "AWS", "Git", "Figma"],
  },
];

export const contact = {
  email: "aadishah132@gmail.com",
  github: "https://github.com/AAdIprog",
  linkedin: "https://www.linkedin.com/in/aadishah-",
  resume: TBC,
};

/** Every unconfirmed field, for /review. Kept in sync by hand with the data above. */
export const openQuestions = [
  "RailNiyojan: the stack the team used, and a link if one is public.",
  "HSINSITU: whether the repo goes public, and the live URL.",
  "Which GitHub contributions you want on the featured list.",
  "Custom domain, and whether the contact form should post anywhere real or just open mail.",
];
