import type { IconName } from "@/components/Icon";

/**
 * Shared written content: principles, the delivery process and team model, engineering standards, industries,
 * technology and common questions. Statements about how we work describe the approach AvenstackTech takes; none cites a
 * client, a number of years, a headcount, a certification or a result, because none have been supplied. Company facts
 * that can be confirmed (founding year, team size, projects delivered) are configured in lib/company.ts and shown only
 * once they are set.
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
    q: "Can you deliver large, multi-phase projects?",
    a: "Yes. Larger programmes are split into scoped phases, each with its own milestones, budget and release, under one accountable engagement lead. The team's size and composition are agreed in the written plan, so progress and spend stay visible throughout.",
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

/* ---- the company: how an engagement is staffed, run and governed ---- */

/** The four statements under the home page hero: what working with the company is like. */
export const trustPoints: { icon: IconName; title: string; text: string }[] = [
  { icon: "users", title: "Cross-functional teams", text: "Engineers, architects, designers, QA and DevOps working as one delivery team." },
  { icon: "calendar", title: "Milestone-based delivery", text: "A written plan, agreed milestones and a demo of working software every iteration." },
  { icon: "shield", title: "Engineering standards", text: "Code review, automated testing, CI/CD and security practice on every project." },
  { icon: "globe", title: "Built for international clients", text: "Remote delivery, written communication and calls scheduled around your working day." },
];

/** The roles an engagement is staffed with. Team size and composition are set in the written plan, so no headcount is stated. */
export const deliveryRoles: { icon: IconName; role: string; text: string }[] = [
  { icon: "target", role: "Engagement lead", text: "Accountable for the plan, budget and communication, and your single point of contact." },
  { icon: "layers", role: "Solution architect", text: "Owns the technical design, the technology choices and the decisions that are expensive to reverse." },
  { icon: "code", role: "Software engineers", text: "Build, review and test the product in iterations: front end, back end, mobile and AI as the work requires." },
  { icon: "pen", role: "Product designer", text: "Researches users, designs the interface and keeps the design system coherent as the product grows." },
  { icon: "check", role: "QA engineer", text: "Plans and automates testing, and signs off each release against the agreed acceptance criteria." },
  { icon: "cloud", role: "DevOps and cloud engineer", text: "Builds the pipelines and infrastructure, and sets up monitoring, backups and security controls." },
];

/** How a delivery is governed, in the order a client meets it. */
export const governance: { icon: IconName; title: string; text: string }[] = [
  { icon: "calendar", title: "A written plan", text: "Scope, milestones, budget and team agreed in writing before build starts, and kept up to date." },
  { icon: "message", title: "Regular reporting", text: "A demo every iteration, written progress notes and a shared list of risks and open decisions." },
  { icon: "workflow", title: "Controlled change", text: "Changes to scope are estimated and agreed before they are built, so budget and timeline stay honest." },
  { icon: "check", title: "Acceptance and sign-off", text: "Each milestone ends with acceptance criteria you review and approve before the next begins." },
];

export interface EngagementModel {
  name: string;
  text: string;
  bestFor: string;
}

/** The ways of engaging, consistent with the pricing answer in the questions below. */
export const engagementModels: EngagementModel[] = [
  {
    name: "Fixed-scope project",
    text: "A defined scope, price and timeline for well-understood work such as a first release, an integration or a redesign.",
    bestFor: "Clear requirements and a set budget",
  },
  {
    name: "Phased programme",
    text: "Larger builds delivered as a series of scoped phases, each with its own milestones, budget and release, so progress and spend stay visible.",
    bestFor: "Platforms, multi-system work and long roadmaps",
  },
  {
    name: "Ongoing support and evolution",
    text: "After launch: monitoring, fixes, updates and new features under an agreed arrangement, or a clean handover to your own team.",
    bestFor: "Live products that keep evolving",
  },
];

/** The standards every engagement is built to: what makes software hold up as usage, data and teams grow. */
export const standards: { icon: IconName; title: string; text: string }[] = [
  {
    icon: "layers",
    title: "Architecture for growth",
    text: "Clear service boundaries, caching and queues where they pay off, and a data model designed for the volumes you expect, with the key decisions recorded.",
  },
  {
    icon: "check",
    title: "Quality gates",
    text: "Peer code review, automated unit, integration and end-to-end tests, and pipelines that stop a release when the checks fail.",
  },
  {
    icon: "lock",
    title: "Security by design",
    text: "Role-based access, input validation, encryption in transit and at rest, secrets management and dependency scanning, reviewed before each release.",
  },
  {
    icon: "pulse",
    title: "Reliability",
    text: "Monitoring, alerting, backups and a rehearsed recovery, with a runbook so your team can operate what we build.",
  },
  {
    icon: "rocket",
    title: "Performance",
    text: "Performance targets and load testing against realistic traffic before launch, rather than after the first incident.",
  },
  {
    icon: "book",
    title: "Documentation and handover",
    text: "Architecture, API and run documentation delivered with the code, so the system never depends on knowing us personally.",
  },
];

/** How distance and time zones are handled. */
export const globalPractices: { title: string; text: string }[] = [
  { title: "Written first", text: "Specifications, decisions and progress live in shared documents, not in someone's memory of a call." },
  { title: "Demos on a schedule", text: "A demo every iteration, recorded for anyone who cannot attend live." },
  { title: "Calls in your working day", text: "Meetings are scheduled in your hours, with an agreed window of overlap." },
  { title: "One accountable lead", text: "A single point of contact for the whole engagement, whatever the size of the team." },
];

/** What is considered for each market. These describe how work is approached, not a legal opinion or a certification. */
export const marketNotes: { region: string; text: string }[] = [
  { region: "United Kingdom", text: "Data-protection requirements such as UK GDPR are considered in the design of any system that handles personal data." },
  { region: "United States", text: "Architecture and security controls are documented to support your own vendor and security reviews." },
  { region: "UAE and Saudi Arabia", text: "Arabic and right-to-left interfaces, and regional data-hosting requirements, are raised at the start of the project." },
  { region: "Australia", text: "The delivery rhythm and meeting times are set around the Australian working day." },
];

/** Date shown on the legal pages: update when the text changes. */
export const legalUpdated = "11 December 2026";

/** Who the company helps, in terms of what each kind of client usually needs. Descriptions of the work, not claims about clients. */
export const audiences: { label: string; title: string; text: string }[] = [
  {
    label: "Startups and founders",
    title: "From first version to a product that scales",
    text: "An MVP, a SaaS platform or an AI feature, built by a team that plans the build and hands over code you own.",
  },
  {
    label: "Growing businesses",
    title: "Software around how you actually work",
    text: "Replace spreadsheets, manual hand-offs and disconnected tools with systems that fit your process and grow with it.",
  },
  {
    label: "Established companies",
    title: "Modernise, integrate and automate",
    text: "Add AI to existing products, connect systems that do not talk to each other, and retire manual work safely.",
  },
];
