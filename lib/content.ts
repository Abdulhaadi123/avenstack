import type { IconName } from "@/components/Icon";

/**
 * Shared written content: principles, the delivery process, industries, technology and common questions.
 * Statements about how we work describe the approach AvenstackTech takes; none cites a client, a number of years,
 * a team size, a certification or a result, because none have been supplied.
 */

/* ---- why AvenstackTech: the principles the engineering is run on ---- */

export const principles: { title: string; text: string }[] = [
  {
    title: "Outcomes before features",
    text: "We start from what the business needs to change, then decide what to build. A shorter feature list that moves the number you care about beats a longer one that does not.",
  },
  {
    title: "Working software, early and often",
    text: "You see something real every iteration. That is how risk gets found while it is still cheap, and how the plan stays honest.",
  },
  {
    title: "Proven technology unless there is a reason not to",
    text: "We choose tools that are well supported and easy to hire for, and we tell you plainly when something newer is worth the risk.",
  },
  {
    title: "Quality is part of the build",
    text: "Code review, automated tests and continuous integration are how we work, not extras added at the end.",
  },
  {
    title: "Security and privacy by default",
    text: "Access control, input validation, secrets handling and data minimisation are designed in from the first sprint.",
  },
  {
    title: "Written down and handed over",
    text: "Decisions, architecture and run instructions are documented, so your business is never dependent on knowing us personally.",
  },
];

/* ---- the delivery process ---- */

export interface ProcessStage {
  n: string;
  title: string;
  /** One line. */
  goal: string;
  what: string[];
  gets: string[];
  needs: string[];
}

export const processStages: ProcessStage[] = [
  {
    n: "01",
    title: "Discover",
    goal: "Understand the business problem and what a good result looks like.",
    what: [
      "Interview the people who do the work and the people who depend on it",
      "Review existing systems, data and constraints",
      "Agree goals, users and how success will be measured",
    ],
    gets: ["A written summary of the problem and goals", "A first view of options and risks"],
    needs: ["Access to the people and systems involved", "A decision-maker who can agree priorities"],
  },
  {
    n: "02",
    title: "Define",
    goal: "Turn the goal into a scoped, estimated plan you can hold us to.",
    what: [
      "Define the first release and what is deliberately left for later",
      "Choose the architecture and key technologies",
      "Estimate effort and agree milestones",
    ],
    gets: ["A scoped proposal with milestones and costs", "An architecture outline and a prioritised backlog"],
    needs: ["Feedback on the proposal", "Agreement on scope, budget and timeline"],
  },
  {
    n: "03",
    title: "Design",
    goal: "Make the important decisions on paper before they are expensive in code.",
    what: [
      "Map user flows and design the interface",
      "Build clickable prototypes and test them with real users",
      "Design the data model and integrations",
    ],
    gets: ["Interface designs and an interactive prototype", "A data and integration design"],
    needs: ["Access to a few real users for testing", "Brand assets, if you have them"],
  },
  {
    n: "04",
    title: "Build",
    goal: "Deliver working software in short iterations, riskiest parts first.",
    what: [
      "Build in iterations of one to two weeks",
      "Review every change and test it automatically",
      "Demonstrate working software at the end of each iteration",
    ],
    gets: ["A regular demo and a staging environment you can try", "Progress reports against the plan"],
    needs: ["Timely answers to questions", "Feedback after each demo"],
  },
  {
    n: "05",
    title: "Launch",
    goal: "Release safely and make sure your team can run it.",
    what: [
      "Final testing, performance and security checks",
      "Data migration, rehearsed before the real thing",
      "A controlled release with monitoring in place",
    ],
    gets: ["The live product", "Documentation, a runbook and training for your team"],
    needs: ["User acceptance testing", "Sign-off for release"],
  },
  {
    n: "06",
    title: "Improve",
    goal: "Learn from real use and keep the product moving.",
    what: [
      "Watch monitoring and usage, and fix what real users reveal",
      "Plan the next releases from evidence",
      "Hand over fully, or continue under an agreed support arrangement",
    ],
    gets: ["A stable product and a prioritised roadmap", "Support terms agreed in writing, if you want them"],
    needs: ["Feedback from users", "A decision on ongoing support"],
  },
];

/* ---- industries ---- */

export interface Industry {
  slug: string;
  name: string;
  icon: IconName;
  /** One line for the home page. */
  short: string;
  /** Where the work usually hurts. */
  challenges: string[];
  /** What we typically build. */
  builds: string[];
  /** Slugs of the services most relevant here. */
  services: string[];
}

export const industries: Industry[] = [
  {
    slug: "startups-saas",
    name: "Startups and SaaS",
    icon: "rocket",
    short: "From a first release to a product customers pay for.",
    challenges: ["Getting a credible first version to market with limited budget", "Choosing foundations that will not need replacing at the first sign of growth", "Balancing speed with the security customers expect"],
    builds: ["MVPs and first releases", "Multi-tenant platforms with billing", "Admin and support tooling", "Public APIs and integrations"],
    services: ["saas-development", "web-applications", "cloud-devops"],
  },
  {
    slug: "healthcare-wellness",
    name: "Healthcare and wellness",
    icon: "pulse",
    short: "Scheduling, records and patient communication, built with care.",
    challenges: ["Administrative load on clinical and support staff", "Fragmented systems and manual re-entry", "Handling sensitive data responsibly"],
    builds: ["Booking and client portals", "Intake and documentation workflows", "Reminders and communication tools", "Internal dashboards"],
    services: ["web-applications", "mobile-applications", "process-automation"],
  },
  {
    slug: "fintech-finance",
    name: "Fintech and financial services",
    icon: "bank",
    short: "Dependable systems for money, data and compliance-sensitive work.",
    challenges: ["Accuracy and auditability of every transaction and record", "Integrating banks, payment providers and internal systems", "Manual document handling and reconciliation"],
    builds: ["Payment and billing integrations", "Document extraction and reconciliation pipelines", "Customer dashboards and portals", "Reporting systems with audit trails"],
    services: ["backend-api", "ai-development", "custom-software"],
  },
  {
    slug: "ecommerce-retail",
    name: "E-commerce and retail",
    icon: "cart",
    short: "Storefronts, operations and the systems that connect them.",
    challenges: ["Orders, stock and fulfilment spread across disconnected tools", "Customer questions that repeat daily", "Storefronts that cannot adapt to how the business sells"],
    builds: ["Custom storefront and checkout work", "Order and inventory integrations", "Customer support assistants", "Operations dashboards"],
    services: ["web-applications", "process-automation", "ai-development"],
  },
  {
    slug: "logistics-operations",
    name: "Logistics and operations",
    icon: "truck",
    short: "Visibility and coordination across jobs, vehicles and people.",
    challenges: ["No live view of where work stands", "Paper and phone calls between the field and the office", "Planning and reporting done by hand"],
    builds: ["Dispatch and job-tracking systems", "Offline-first field apps", "Integration with ERP and invoicing", "Operational reporting"],
    services: ["mobile-applications", "custom-software", "backend-api"],
  },
  {
    slug: "real-estate-property",
    name: "Real estate and property",
    icon: "building",
    short: "Listings, enquiries, maintenance and portfolios, in one place.",
    challenges: ["Enquiries and viewings coordinated by message", "Maintenance requests and tenant communication", "Reporting across a portfolio"],
    builds: ["Listing and search platforms", "Tenant and owner portals", "Maintenance and task workflows", "Automated reporting"],
    services: ["web-applications", "custom-software", "process-automation"],
  },
  {
    slug: "education-training",
    name: "Education and training",
    icon: "book",
    short: "Learning platforms and the administration behind them.",
    challenges: ["Enrolment, scheduling and progress tracked in separate tools", "Content that is difficult to keep up to date", "Support load around learners' questions"],
    builds: ["Learning and course platforms", "Learner portals and apps", "Admin and reporting tools", "AI-assisted support and search"],
    services: ["web-applications", "saas-development", "ai-development"],
  },
  {
    slug: "professional-services",
    name: "Professional services",
    icon: "briefcase",
    short: "Less administration between your people and their clients.",
    challenges: ["Document-heavy processes and repeated data entry", "Client communication spread across email threads", "Time recording and billing done after the fact"],
    builds: ["Client portals", "Document intake and extraction", "Workflow and approval systems", "Knowledge search for internal teams"],
    services: ["custom-software", "ai-development", "process-automation"],
  },
];

export const industryBySlug = (slug: string) => industries.find((i) => i.slug === slug);

/* ---- technology ---- */

export const techGroups: { group: string; text: string; items: string[] }[] = [
  { group: "Interface", text: "Fast, accessible front ends and mobile apps.", items: ["TypeScript", "React", "Next.js", "React Native", "Tailwind CSS", "Figma"] },
  { group: "Services", text: "APIs and business logic that are easy to test and extend.", items: ["Node.js", "Python", "FastAPI", "REST", "GraphQL", "OpenAPI"] },
  { group: "Data", text: "Relational first, with the right tool for specialised needs.", items: ["PostgreSQL", "Redis", "pgvector", "Object storage", "Message queues"] },
  { group: "AI", text: "Model integration, retrieval and evaluation.", items: ["LLM provider APIs", "Open-source models", "Retrieval and embeddings", "Evaluation harnesses"] },
  { group: "Platform", text: "Infrastructure defined in code and delivered by pipelines.", items: ["AWS", "Google Cloud", "Azure", "Docker", "Kubernetes", "Terraform", "GitHub Actions"] },
];

/* ---- common questions ---- */

export const faqs: { q: string; a: string }[] = [
  {
    q: "What kinds of projects do you take on?",
    a: "Custom software, AI features and assistants, SaaS products, web and mobile applications, APIs, process automation and cloud infrastructure. If you are not sure which of these your problem needs, describe the problem and we will help work it out.",
  },
  {
    q: "How big does a project need to be?",
    a: "We work on focused, well-scoped projects as well as larger programmes. The inquiry form asks for an estimated budget so that we can reply with a realistic suggestion, and a smaller first phase is often the right way to begin.",
  },
  {
    q: "How do you price work?",
    a: "After discovery we propose a scope, a plan and a price. Depending on the project that may be a fixed price for a defined phase or a time-based arrangement with a cap. We explain the options and put the terms in writing before work starts.",
  },
  {
    q: "Do you work with clients in other countries and time zones?",
    a: "Yes. We work remotely with organisations internationally, with written specifications, regular demos and calls scheduled around your working day.",
  },
  {
    q: "Who owns the software and data?",
    a: "Ownership, licensing and data-handling terms are agreed in writing before work begins. Our aim is that you own the custom software built for you and control your data.",
  },
  {
    q: "What happens after launch?",
    a: "We hand over documentation and a runbook, and we can continue to support and improve the product under an agreed arrangement, or step back so that your own team takes over.",
  },
  {
    q: "How do we start?",
    a: "Send us a short description of what you are trying to do using the project form. We reply by email with questions or a proposal to talk, and a discovery call is the usual next step.",
  },
];

/** Used on the About page: the disciplines a project draws on. Capabilities, not a headcount. */
export const disciplines: { title: string; text: string; icon: IconName }[] = [
  { title: "Software engineering", text: "Front-end, back-end and mobile engineers who write maintainable, tested code.", icon: "code" },
  { title: "AI engineering", text: "Integrating, evaluating and operating models inside real products and workflows.", icon: "chip" },
  { title: "Product and design", text: "Research, interaction design and design systems that keep the product coherent.", icon: "pen" },
  { title: "Cloud and delivery", text: "Infrastructure as code, pipelines, monitoring and security practice.", icon: "cloud" },
];

export const aboutBeliefs: { title: string; text: string }[] = [
  { title: "Technology should earn its place", text: "We recommend what solves the problem, including advice to buy rather than build, or to build less." },
  { title: "Clear beats clever", text: "Simple designs and plain explanations make software that your team can understand, change and trust." },
  { title: "Honest scoping", text: "We say what is risky, what we do not know yet and what we would leave out." },
  { title: "Partnership over hand-offs", text: "We work alongside your team and are open about progress, trade-offs and mistakes." },
];

/** Date shown on the legal pages: update when the text changes. */
export const legalUpdated = "11 December 2026";
