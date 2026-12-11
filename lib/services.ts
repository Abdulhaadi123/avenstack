import type { IconName } from "@/components/Icon";

/**
 * The nine services. Each one is told through the business problem it solves, how we approach it, what we build and
 * what the client receives. No results or statistics appear here: none have been supplied. Projects that draw on a service are listed in lib/work.ts.
 */

export type Layer = "experience" | "intelligence" | "services" | "platform";

export const layers: { key: Layer; name: string; text: string }[] = [
  { key: "experience", name: "Experience", text: "Web and mobile interfaces, and the design behind them." },
  { key: "intelligence", name: "Intelligence", text: "AI features, assistants and automated workflows." },
  { key: "services", name: "Services", text: "Business logic, APIs, data and integrations." },
  { key: "platform", name: "Platform", text: "Cloud infrastructure, delivery pipelines and reliability." },
];

export interface Service {
  slug: string;
  name: string;
  /** One line for lists and cards. */
  short: string;
  layer: Layer;
  icon: IconName;
  /** The opening paragraph of the service's page. */
  summary: string;
  /** For search results: under 160 characters. */
  metaDescription: string;
  /** The problem and the answer in one sentence each, for the home page's explorer. */
  pitch: { problem: string; solution: string };
  problems: { title: string; text: string }[];
  approach: { title: string; text: string }[];
  builds: string[];
  capabilities: { title: string; text: string }[];
  useCases: { title: string; text: string }[];
  deliverables: string[];
  tech: string[];
  steps: { title: string; text: string }[];
  faqs: { q: string; a: string }[];
}

export const services: Service[] = [
  {
    slug: "custom-software",
    name: "Custom Software Development",
    short: "Software built around the way your business actually runs.",
    layer: "services",
    icon: "code",
    summary:
      "When off-the-shelf tools force your team into workarounds, we design and build software that fits the way you operate: internal systems, customer-facing platforms and the integrations that connect them.",
    metaDescription:
      "Custom software development for businesses that have outgrown spreadsheets and off-the-shelf tools: internal systems, portals, workflows and integrations.",
    pitch: {
      problem: "Your team works around tools that were never built for your process.",
      solution: "We build the system your process needs, scoped tightly, delivered in working increments and documented so you can run it.",
    },
    problems: [
      {
        title: "Workarounds have become the process",
        text: "Spreadsheets, shared inboxes and copy-and-paste hold critical work together. Nobody is certain which version is right, and one person leaving could stall operations.",
      },
      {
        title: "Off-the-shelf software almost fits",
        text: "Subscriptions pile up, each covering most of a need. The missing part is where time, errors and frustration collect.",
      },
      {
        title: "A legacy system nobody wants to touch",
        text: "It works, but every change is slow and risky, the original developers have moved on, and each new requirement costs more than the last.",
      },
    ],
    approach: [
      { title: "Model the work before the screens", text: "We map the real process, the data and the edge cases first, so the software reflects how work happens rather than an assumption about it." },
      { title: "Ship the smallest useful version", text: "We start with the workflow that matters most and put it in front of real users early, then build outwards from what we learn." },
      { title: "Integrate rather than isolate", text: "New software connects to the tools, data and accounts you already depend on, so people are not asked to work in two places." },
      { title: "Leave you in control", text: "Clean code, documentation and a proper handover, so that running the system does not depend on us." },
    ],
    builds: [
      "Internal operations tools and back-office systems",
      "Customer and partner portals",
      "Workflow and approval engines",
      "Reporting dashboards and data views",
      "Integrations between your existing systems",
      "Modernisation or replacement of legacy applications",
    ],
    capabilities: [
      { title: "Domain and data modelling", text: "A data model that matches the business, so reports and changes stay straightforward as the system grows." },
      { title: "Roles, permissions and audit trails", text: "The right people see and change the right things, and there is a record of who did what." },
      { title: "Integration with existing systems", text: "Connections to accounting, CRM, e-commerce, identity and third-party APIs." },
      { title: "Incremental migration", text: "Move from a legacy system in stages, without a risky overnight switch." },
    ],
    useCases: [
      { title: "Replacing a spreadsheet-driven operation", text: "A proper system with validation, history and permissions, built from the process the spreadsheet grew around." },
      { title: "A client portal", text: "Documents, status updates and approvals in one place, instead of long email threads." },
      { title: "Quoting, ordering or scheduling", text: "A tool that applies your pricing and scheduling rules consistently." },
      { title: "Consolidating disconnected tools", text: "One interface over the systems your team switches between today." },
    ],
    deliverables: [
      "Scoped requirements and a prioritised backlog",
      "Working software released in increments",
      "Source code in a repository you control",
      "Technical documentation and a runbook",
      "Staging and production environments",
      "A handover session for your team",
    ],
    tech: ["TypeScript", "React", "Next.js", "Node.js", "Python", "PostgreSQL", "REST and GraphQL", "Docker", "AWS"],
    steps: [
      { title: "Discovery", text: "We interview the people who do the work, map the process and agree what success looks like." },
      { title: "Scope and architecture", text: "We define the first release, choose the architecture and agree a plan you can hold us to." },
      { title: "Iterative build", text: "Working software every iteration, reviewed with you, with the riskiest parts first." },
      { title: "Testing and data migration", text: "Automated tests, user acceptance testing and a rehearsed migration of existing data." },
      { title: "Launch and handover", text: "A controlled release, documentation and training, and support while the system settles." },
    ],
    faqs: [
      {
        q: "How is custom software different from buying a tool?",
        a: "A tool gives you its way of working; custom software gives you yours. Buying makes sense when a product already fits closely, and we will tell you when that is the case.",
      },
      {
        q: "Can you work with our existing system?",
        a: "Yes. We often start from an existing codebase or database, review it, and extend or replace it in stages.",
      },
      {
        q: "Who owns the code?",
        a: "Ownership and licensing are agreed in writing before work starts. Our aim is that you own the custom software built for you, and the proposal will state the terms.",
      },
    ],
  },
  {
    slug: "ai-development",
    name: "AI Development and Integration",
    short: "AI features and assistants that work inside your real systems.",
    layer: "intelligence",
    icon: "chip",
    summary:
      "We design, build and integrate AI where it earns its place: assistants that answer from your own knowledge, systems that read and route documents, and models connected to the products and workflows your team already uses.",
    metaDescription:
      "AI development and integration: assistants grounded in your data, document extraction, triage and AI features built into your products, with evaluation and guardrails.",
    pitch: {
      problem: "AI pilots impress in a demo and stall before production.",
      solution: "We build AI into your actual workflows, with evaluation, guardrails and human review, so it can be trusted day to day.",
    },
    problems: [
      {
        title: "Pilots that never reach production",
        text: "A prototype works on hand-picked examples. Real data is messier, edge cases multiply, and nobody owns the path to something dependable.",
      },
      {
        title: "Skilled time lost to reading, sorting and answering",
        text: "People spend hours triaging requests, copying data out of documents and answering the same questions from internal knowledge.",
      },
      {
        title: "Uncertainty about where AI helps",
        text: "It is hard to separate real opportunity from hype, and harder still to judge the risks around accuracy, privacy and cost.",
      },
    ],
    approach: [
      { title: "Start with the task, not the model", text: "We pick use cases by business value and feasibility, and choose models and tools only after that." },
      { title: "Evaluate before you trust", text: "We build a test set from your real examples and measure accuracy before anything goes live, then keep measuring." },
      { title: "Keep people in the loop where it matters", text: "Low-risk steps run automatically; consequential ones are routed for human review with the evidence attached." },
      { title: "Design for cost, privacy and change", text: "Data handling is explicit, costs are monitored, and the design lets you switch providers as the technology moves." },
    ],
    builds: [
      "Assistants grounded in your documents and data (retrieval-augmented generation)",
      "Document processing and structured data extraction",
      "Classification, triage and routing of requests",
      "AI features inside existing products",
      "Evaluation suites, logging and monitoring",
      "Integrations with model provider APIs and self-hosted models",
    ],
    capabilities: [
      { title: "Retrieval and knowledge search", text: "Answers drawn from your own content, with sources shown so people can check them." },
      { title: "Structured extraction", text: "Turning documents, emails and forms into clean, validated records." },
      { title: "Agentic workflows with approvals", text: "Multi-step tasks that use tools and pause for a person when stakes are high." },
      { title: "Evaluation, guardrails and monitoring", text: "Measured accuracy, input and output checks, usage and cost visibility." },
    ],
    useCases: [
      { title: "A support assistant", text: "Answers from product documentation and hands the conversation to a person when it should." },
      { title: "Document intake", text: "Extracting fields from invoices, contracts or forms straight into your systems." },
      { title: "Request triage", text: "Sorting inbound requests by topic, urgency and owner before anyone opens them." },
      { title: "Natural-language search", text: "Finding the right internal answer without knowing where it is filed." },
    ],
    deliverables: [
      "A feasibility assessment and recommended use cases",
      "A working AI feature integrated into your product or workflow",
      "An evaluation set and a measured accuracy report",
      "Guardrails, logging and cost controls",
      "Documentation of data flows, prompts and known limits",
      "Handover and monitoring guidance",
    ],
    tech: ["Python", "TypeScript", "LLM provider APIs", "Open-source models", "PostgreSQL with pgvector", "FastAPI", "Docker", "AWS"],
    steps: [
      { title: "Opportunity and feasibility", text: "We assess where AI can help, what data exists and what could go wrong, and agree the first use case." },
      { title: "Data and evaluation design", text: "We gather real examples, define what a correct result is and build the test set." },
      { title: "Prototype on real data", text: "A working prototype measured against the test set, so the conversation is about results, not demos." },
      { title: "Integrate and harden", text: "Connection to your systems, guardrails, review steps, logging and cost limits." },
      { title: "Launch and monitor", text: "A staged rollout with monitoring, and a plan for improving it as usage teaches us more." },
    ],
    faqs: [
      {
        q: "Will our data be used to train public models?",
        a: "We choose providers and settings so that your data is not used for training where the provider allows that, and we document every data flow. The details depend on the provider and your requirements, and we will go through them with you before building.",
      },
      {
        q: "How accurate will it be?",
        a: "It depends on the task and the data, which is why we build an evaluation set from your real examples first and report measured accuracy instead of promising a number in advance.",
      },
      {
        q: "Do we need a large dataset?",
        a: "Often not. Many useful systems work from your existing documents and records without training a model at all.",
      },
    ],
  },
  {
    slug: "saas-development",
    name: "SaaS Product Development",
    short: "From first release to a multi-tenant product customers pay for.",
    layer: "services",
    icon: "layers",
    summary:
      "We take software-as-a-service products from idea to a reliable, billable platform: the architecture, accounts and subscriptions, and the product engineering behind a first release and the ones that follow.",
    metaDescription:
      "SaaS product development: multi-tenant architecture, authentication, subscription billing, admin tooling and the engineering to launch and grow your product.",
    pitch: {
      problem: "An idea has to become a product people can sign up for and pay for.",
      solution: "We build the product foundations properly, with tenancy, billing and security in place, and get a first version in front of customers.",
    },
    problems: [
      {
        title: "A first release with no clear edge",
        text: "Everything seems essential, so scope grows and launch slips. The smallest product a customer would pay for is never defined.",
      },
      {
        title: "A prototype that cannot carry real customers",
        text: "Sign-up, permissions, billing, data isolation and support tooling are missing, and bolting them on later costs more than building them once.",
      },
      {
        title: "Engineering that slows as the product grows",
        text: "Early shortcuts compound. Each feature takes longer than the last, and releases feel risky.",
      },
    ],
    approach: [
      { title: "Define the smallest sellable product", text: "We work with you to cut the first release down to what proves the value to a paying customer." },
      { title: "Build the foundations once", text: "Authentication, tenancy, roles, billing and audit trails are done properly at the start, when they are cheapest." },
      { title: "Instrument from day one", text: "Product analytics, error tracking and logging, so decisions after launch are based on evidence." },
      { title: "Plan for the next ten features", text: "A modular architecture and automated tests keep later releases fast and safe." },
    ],
    builds: [
      "Multi-tenant application architecture",
      "Sign-up, authentication and team management",
      "Subscriptions, plans and invoicing",
      "Admin consoles and support tooling",
      "Usage analytics and product metrics",
      "Public APIs, webhooks and integrations",
    ],
    capabilities: [
      { title: "Tenant data isolation", text: "Each customer's data is separated by design, with access rules enforced on the server." },
      { title: "Subscription billing", text: "Plans, trials, upgrades, invoices and failed-payment handling through a payment provider." },
      { title: "Roles and permissions", text: "Owner, admin and member roles that match how customer teams work." },
      { title: "Product analytics and feature flags", text: "Measure adoption and release safely to part of your user base first." },
    ],
    useCases: [
      { title: "From internal tool to product", text: "Turning software you built for yourself into something other companies can subscribe to." },
      { title: "A founder's first release", text: "An MVP engineered to take its first paying customers and keep growing." },
      { title: "Team accounts, billing and an API", text: "Adding the missing platform layers to an application that already has users." },
      { title: "Re-architecting for multiple customers", text: "Moving a single-customer product to a proper multi-tenant design." },
    ],
    deliverables: [
      "A product scope and release plan",
      "A production-ready application",
      "Billing and subscription configuration",
      "Admin and support tools",
      "Analytics and error monitoring",
      "Documentation and a suggested roadmap",
    ],
    tech: ["Next.js", "React", "TypeScript", "Node.js", "PostgreSQL", "Redis", "Stripe", "AWS", "Terraform"],
    steps: [
      { title: "Product definition", text: "We clarify the customer, the problem and the smallest release worth charging for." },
      { title: "Architecture and design", text: "Tenancy model, data design, key flows and the interface, agreed before the build." },
      { title: "MVP build", text: "Incremental delivery with working software at the end of every iteration." },
      { title: "Beta with real users", text: "A closed release to early customers, with feedback and metrics driving the next priorities." },
      { title: "Launch and iterate", text: "Public launch, then a steady rhythm of improvements, supported or handed to your team." },
    ],
    faqs: [
      {
        q: "Can you build only the first release?",
        a: "Yes. Many engagements start with a tightly scoped first release, built on foundations that can carry later features.",
      },
      {
        q: "Which payment providers do you integrate?",
        a: "Stripe is the common choice. We integrate other providers where your market or customers require it.",
      },
      {
        q: "Do you help decide what to build?",
        a: "We bring product engineering input and an honest view on scope and trade-offs. The decisions about what to build stay with you.",
      },
    ],
  },
  {
    slug: "web-applications",
    name: "Web Application Development",
    short: "Fast, accessible web applications your users rely on every day.",
    layer: "experience",
    icon: "browser",
    summary:
      "We build web applications and business websites that are fast, accessible and easy to maintain: dashboards, portals, marketplaces and complex interfaces, engineered for the browsers and devices your users actually have.",
    metaDescription:
      "Web application development with React and Next.js: fast, accessible dashboards, portals, marketplaces and business websites built to be maintained.",
    pitch: {
      problem: "The web interface is slow, hard to use, or hard to change.",
      solution: "We build fast, accessible, well-structured web applications that are pleasant to use and straightforward to extend.",
    },
    problems: [
      {
        title: "A slow, fragile front end",
        text: "Pages take seconds to become usable, layouts break on some devices, and each change risks breaking something else.",
      },
      {
        title: "An interface built around the database, not the user",
        text: "Screens mirror internal data structures, so people need training to complete simple tasks.",
      },
      {
        title: "A site or app only a developer can change",
        text: "Routine content and configuration changes queue behind engineering because nothing was designed for non-developers.",
      },
    ],
    approach: [
      { title: "Performance is a requirement", text: "We set performance budgets, measure real-user speed and treat regressions as defects." },
      { title: "Accessibility from the start", text: "Semantic markup, keyboard support and sensible contrast are built in, not retrofitted." },
      { title: "Components and design systems", text: "Reusable, consistent building blocks make the product coherent and faster to extend." },
      { title: "Typed and tested", text: "TypeScript and automated tests catch mistakes before your users do." },
    ],
    builds: [
      "Business web applications and dashboards",
      "Customer and partner portals",
      "Marketplaces and directories",
      "Company websites with a content management layer",
      "Progressive web apps",
      "Complex forms, data tables and visualisations",
    ],
    capabilities: [
      { title: "Server rendering and static generation", text: "Quick first loads and pages that search engines can read." },
      { title: "Accessible, responsive interfaces", text: "Interfaces that work from a phone to a large monitor, by keyboard as well as by mouse." },
      { title: "Design-system implementation", text: "Your brand and components applied consistently across every screen." },
      { title: "Search-friendly architecture", text: "Clean URLs, structured data and metadata for the pages that need to be found." },
    ],
    useCases: [
      { title: "An operations dashboard", text: "Live views of orders, jobs or inventory with filters and drill-downs." },
      { title: "A self-service customer portal", text: "Customers check status, download documents and raise requests without calling you." },
      { title: "A marketplace or directory", text: "Listings, search, profiles and messaging for two sides of a market." },
      { title: "A company website that earns enquiries", text: "A fast, structured site with a CMS and a form that reaches your team." },
    ],
    deliverables: [
      "Interface designs and a component library",
      "The deployed web application",
      "Source code and technical documentation",
      "Performance and accessibility checks",
      "Analytics and error monitoring",
      "Hosting and deployment pipeline",
    ],
    tech: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Node.js", "PostgreSQL", "GraphQL", "Playwright", "Vercel and AWS"],
    steps: [
      { title: "Requirements and user flows", text: "We agree who uses the application, what they need to do and how success is measured." },
      { title: "Design and prototype", text: "Interactive prototypes tested with real users before development begins." },
      { title: "Build in iterations", text: "Interface and back end developed together, reviewed with you every iteration." },
      { title: "Quality and performance", text: "Cross-browser testing, accessibility review and performance tuning." },
      { title: "Launch and support", text: "A monitored release, then ongoing improvements or a clean handover." },
    ],
    faqs: [
      {
        q: "Which technologies do you use for the front end?",
        a: "Mostly React and Next.js with TypeScript, because they are well supported and easy to hire for. We choose the tools that suit the product, not the other way round.",
      },
      {
        q: "Can you work from our designs?",
        a: "Yes. We can implement designs you already have, or design the interface ourselves if you need that too.",
      },
      {
        q: "Will the site be good for search?",
        a: "We build the technical foundations: speed, structure, metadata and clean URLs. Ranking also depends on content and competition, which no one can guarantee.",
      },
    ],
  },
  {
    slug: "mobile-applications",
    name: "Mobile Application Development",
    short: "iOS and Android apps that work well in the field and offline.",
    layer: "experience",
    icon: "phone",
    summary:
      "We design and build iOS and Android applications for customers and for teams on the move: reliable, responsive, and connected to the systems behind your business.",
    metaDescription:
      "Mobile app development for iOS and Android: cross-platform and native apps with offline support, push notifications and secure back-end integration.",
    pitch: {
      problem: "Customers or staff need your product in their pocket, and it has to work with poor signal.",
      solution: "We build iOS and Android apps on a shared codebase where that makes sense, and natively where it matters, connected securely to your back end.",
    },
    problems: [
      {
        title: "Two platforms, one budget",
        text: "Building and maintaining separate iOS and Android apps doubles the cost unless the architecture is chosen with care.",
      },
      {
        title: "Apps that fail where they are used",
        text: "Field teams lose work when the signal drops, and customers abandon apps that feel slow or unreliable.",
      },
      {
        title: "An app disconnected from the business",
        text: "The app has its own data and its own logic, so staff re-enter information and customers see different answers than your team does.",
      },
    ],
    approach: [
      { title: "Choose the right build path", text: "Cross-platform for most products, native modules where performance or device features demand it, and a clear reason for each decision." },
      { title: "Design for real conditions", text: "Poor connectivity, interruptions and one-handed use are design inputs, not edge cases." },
      { title: "One source of truth", text: "The app and your other systems use the same APIs and data, so everyone sees the same answer." },
      { title: "Release like a product", text: "Automated builds, beta channels and store submission handled as part of the work." },
    ],
    builds: [
      "iOS and Android apps from a shared codebase",
      "Native modules where performance demands them",
      "Offline-first data and background sync",
      "Push notifications and in-app messaging",
      "Camera, location, biometrics and other device features",
      "App Store and Google Play submission and release management",
    ],
    capabilities: [
      { title: "Offline-first design", text: "Work continues without a connection and synchronises safely when it returns." },
      { title: "Secure authentication", text: "Single sign-on, biometric unlock and secure token storage." },
      { title: "Device integration", text: "Camera, barcode scanning, maps, notifications and files." },
      { title: "Release automation", text: "Repeatable builds, beta distribution and staged rollouts." },
    ],
    useCases: [
      { title: "A field-team app", text: "Job lists, forms, photos and signatures captured on site, even offline." },
      { title: "A customer app for a service business", text: "Bookings, status, payments and messages in one place." },
      { title: "A companion to a web product", text: "The essential tasks of your platform, optimised for a phone." },
      { title: "Internal tools on staff devices", text: "Approvals, checklists and inspections replacing paper." },
    ],
    deliverables: [
      "Interface design and an interactive prototype",
      "iOS and Android applications",
      "Back-end APIs the apps depend on",
      "Store listings and submission",
      "Source code and documentation",
      "Crash reporting and analytics",
    ],
    tech: ["React Native", "Expo", "TypeScript", "Swift", "Kotlin", "REST APIs", "Push notifications", "Firebase", "AWS"],
    steps: [
      { title: "Discovery and platform choice", text: "We define the users, the key tasks and the right approach for each platform." },
      { title: "Design and prototype", text: "Tappable prototypes tested on real devices before engineering starts." },
      { title: "Build and integrate", text: "App and API developed together, with regular builds you can install and try." },
      { title: "Device and beta testing", text: "Testing across devices and operating systems, then a beta with real users." },
      { title: "Store release and support", text: "Submission, launch, monitoring and updates as the platforms evolve." },
    ],
    faqs: [
      {
        q: "Should we build native or cross-platform?",
        a: "Cross-platform suits most products and keeps cost and maintenance down. Where a feature needs native performance or deep device access, we build that part natively. We will explain the trade-offs for your case.",
      },
      {
        q: "Do you handle App Store and Google Play submission?",
        a: "Yes. Store listings, review requirements and release management are part of the work.",
      },
      {
        q: "Can the app work offline?",
        a: "Yes, where it is needed. Offline-first design affects the architecture, so we decide it early.",
      },
    ],
  },
  {
    slug: "backend-api",
    name: "Backend and API Engineering",
    short: "Dependable services, data models and integrations behind your product.",
    layer: "services",
    icon: "server",
    summary:
      "We engineer the part of your product that users never see but everything depends on: secure, well-structured APIs, data models, background processing and the integrations between systems.",
    metaDescription:
      "Backend and API engineering: secure REST and GraphQL APIs, data modelling, background jobs and third-party integrations built to scale and be maintained.",
    pitch: {
      problem: "The back end is slow, tangled, or too fragile to build on.",
      solution: "We design clean APIs and data models, add the tests and monitoring that make them dependable, and connect them to everything else.",
    },
    problems: [
      {
        title: "A back end that has become tangled",
        text: "Logic is duplicated across services, nobody knows the full data flow, and a small change can break an unrelated feature.",
      },
      {
        title: "Integrations that fail quietly",
        text: "Data moves between systems through fragile scripts, and problems surface only when a customer or a finance report shows the gap.",
      },
      {
        title: "Performance and reliability limits",
        text: "Slow queries, timeouts and outages appear as usage grows, and the team spends its time firefighting.",
      },
    ],
    approach: [
      { title: "Design the contract first", text: "We agree the API's shape, errors and versioning before writing code, so clients and servers can be built in parallel." },
      { title: "Model data carefully", text: "A sound schema and migration discipline prevent most of the problems that appear later." },
      { title: "Make failure visible", text: "Structured logs, metrics, alerts and retries, so problems are caught and handled rather than discovered." },
      { title: "Secure by default", text: "Authentication, authorisation, input validation and secrets management are part of the design from the start." },
    ],
    builds: [
      "REST and GraphQL APIs",
      "Data models, databases and migrations",
      "Authentication and authorisation",
      "Background jobs, queues and scheduled tasks",
      "Third-party integrations and webhooks",
      "Performance tuning and observability",
    ],
    capabilities: [
      { title: "API design and documentation", text: "Consistent, versioned APIs with documentation your other developers can use." },
      { title: "Relational and document data", text: "Schema design, indexing and query optimisation for PostgreSQL and similar databases." },
      { title: "Event-driven processing", text: "Queues and workers that handle spikes and retry safely." },
      { title: "Security and compliance practices", text: "Access control, encryption and audit logging designed for your risk profile." },
    ],
    useCases: [
      { title: "An API for a mobile app", text: "A single, secure back end serving iOS, Android and web." },
      { title: "Connecting your CRM, billing and operations", text: "Reliable synchronisation with monitoring and alerts when something fails." },
      { title: "Untangling a monolith", text: "Separating the parts that change often from those that rarely do." },
      { title: "A public API for your product", text: "Keys, rate limits, documentation and webhooks for your customers' developers." },
    ],
    deliverables: [
      "An API specification and documentation",
      "The implemented services and database",
      "Automated tests and a CI pipeline",
      "Monitoring, logging and alerting",
      "Security review notes",
      "A runbook for your team",
    ],
    tech: ["Node.js", "TypeScript", "Python", "FastAPI", "PostgreSQL", "Redis", "GraphQL", "OpenAPI", "Docker", "AWS"],
    steps: [
      { title: "Review and requirements", text: "We study the current system, data and integration points, and the demands placed on them." },
      { title: "API and data design", text: "Contracts, schema and security model agreed before implementation." },
      { title: "Implementation with tests", text: "Services built with automated tests and continuous integration." },
      { title: "Load and security testing", text: "We test behaviour under load and review the main attack surfaces." },
      { title: "Release and observe", text: "A staged deployment with monitoring, then tuning from real traffic." },
    ],
    faqs: [
      {
        q: "Can you improve an existing back end instead of rebuilding it?",
        a: "Often, yes. We review it first, then fix the highest-risk areas and refactor in stages where a rewrite would carry more risk than it removes.",
      },
      {
        q: "Which databases do you work with?",
        a: "Mostly PostgreSQL, plus Redis and document or search databases where they fit the problem.",
      },
      {
        q: "Do you document the APIs?",
        a: "Yes. We deliver an OpenAPI or GraphQL schema and written guidance for the developers who will use it.",
      },
    ],
  },
  {
    slug: "process-automation",
    name: "Business Process Automation",
    short: "Repetitive work handled by systems, so your people can do the rest.",
    layer: "intelligence",
    icon: "workflow",
    summary:
      "We map your processes, find the repetitive and error-prone steps, and automate them: connecting your tools, moving data between them and routing exceptions to the right person.",
    metaDescription:
      "Business process automation: workflow design, system integrations, document and data pipelines, approvals and reporting that remove repetitive manual work.",
    pitch: {
      problem: "Skilled people spend their days re-keying data and chasing approvals.",
      solution: "We automate the repetitive steps, connect your systems and route exceptions to people, with a clear record of what ran.",
    },
    problems: [
      {
        title: "Manual hand-offs between tools",
        text: "Data is copied from one system to another by hand, which is slow, easy to get wrong and impossible to audit.",
      },
      {
        title: "Approvals and follow-ups that stall",
        text: "Requests sit in inboxes. Nobody knows what is waiting, with whom, or for how long.",
      },
      {
        title: "Reporting that takes days",
        text: "Numbers are gathered from several places and assembled by hand, so by the time a report is ready it is out of date.",
      },
    ],
    approach: [
      { title: "Map the process as it really runs", text: "We follow the work, including the exceptions, before deciding what to automate." },
      { title: "Automate the stable parts first", text: "Rules-based steps are automated reliably; judgement calls stay with people, supported by better information." },
      { title: "Make every run traceable", text: "Logs and dashboards show what ran, what failed and what needs attention." },
      { title: "Choose the lightest tool that works", text: "Where a configured workflow tool is enough, we use it; where it is not, we write code." },
    ],
    builds: [
      "Workflow automation across your existing tools",
      "Document and data pipelines",
      "Approval and notification flows",
      "Scheduled and on-demand reporting",
      "Integrations between SaaS applications",
      "Browser-based automation where no API exists",
    ],
    capabilities: [
      { title: "Process analysis", text: "A clear picture of current steps, volumes and where time is lost." },
      { title: "System integration", text: "Reliable connections between CRM, finance, support, e-commerce and internal systems." },
      { title: "Exception handling", text: "Items that do not fit the rules go to a person with the context attached." },
      { title: "Monitoring and alerts", text: "You are told when something fails, not when a customer notices." },
    ],
    useCases: [
      { title: "Order-to-invoice", text: "Orders flowing from storefront to fulfilment to accounting without re-entry." },
      { title: "Onboarding", text: "Creating accounts, documents and tasks across several systems from one form." },
      { title: "Approval chains", text: "Purchase or leave requests routed, reminded and recorded automatically." },
      { title: "Weekly reporting", text: "Figures from several tools compiled into one report on a schedule." },
    ],
    deliverables: [
      "A documented process map and an automation plan",
      "The built and tested automations",
      "Integration with your systems",
      "Run logs and failure alerts",
      "Operating instructions for your team",
      "A list of further opportunities, ranked",
    ],
    tech: ["Python", "Node.js", "n8n", "REST APIs", "Webhooks", "PostgreSQL", "Playwright", "AWS Lambda"],
    steps: [
      { title: "Process mapping", text: "Workshops and observation to document how the work really runs, with volumes and pain points." },
      { title: "Opportunity ranking", text: "We rank automations by value, risk and effort and agree the first set." },
      { title: "Build and integrate", text: "Automations built against your real systems, with error handling from the start." },
      { title: "Parallel run", text: "The automation runs beside the manual process until the results match." },
      { title: "Switch over and support", text: "Cut-over, training and monitoring, with a path to the next automations." },
    ],
    faqs: [
      {
        q: "What should we automate first?",
        a: "Usually the high-volume, rules-based steps that cost the most time and cause the most errors. We rank candidates with you during process mapping.",
      },
      {
        q: "What happens when the automation fails?",
        a: "It is designed to fail visibly: the item is held, the right person is alerted, and nothing is silently dropped.",
      },
      {
        q: "Do we need to replace our current tools?",
        a: "No. Automation usually connects the tools you already have.",
      },
    ],
  },
  {
    slug: "cloud-devops",
    name: "Cloud Infrastructure and DevOps",
    short: "Infrastructure that is secure, repeatable and affordable to run.",
    layer: "platform",
    icon: "cloud",
    summary:
      "We design, build and operate the cloud foundations your software runs on: infrastructure as code, automated delivery pipelines, monitoring and the security and cost practices that keep them dependable.",
    metaDescription:
      "Cloud infrastructure and DevOps: AWS, Azure and Google Cloud architecture, infrastructure as code, CI/CD pipelines, monitoring, security and cost control.",
    pitch: {
      problem: "Deployments are manual, risky, and dependent on one person's knowledge.",
      solution: "We put infrastructure in code and releases in pipelines, with monitoring, backups and costs under control.",
    },
    problems: [
      {
        title: "Releases that depend on heroics",
        text: "Deployments are manual and stressful, happen out of hours, and only one or two people know how they work.",
      },
      {
        title: "Infrastructure nobody can reproduce",
        text: "Servers were configured by hand over years. If one fails, rebuilding it is guesswork.",
      },
      {
        title: "Cloud bills and security gaps",
        text: "Resources are over-provisioned, access is broader than it should be, and nobody has a clear view of either.",
      },
    ],
    approach: [
      { title: "Everything as code", text: "Infrastructure and configuration are versioned, reviewed and reproducible, so environments match and recovery is predictable." },
      { title: "Automate the path to production", text: "Every change is built, tested and deployed by a pipeline, with the same steps every time." },
      { title: "Observe before you optimise", text: "Metrics, logs and alerts come first, so tuning and cost decisions rest on evidence." },
      { title: "Least privilege and tested recovery", text: "Access is narrow by default, and backups are restored in practice, not only in theory." },
    ],
    builds: [
      "Cloud architecture and migration",
      "Infrastructure as code",
      "CI/CD pipelines",
      "Containers and orchestration",
      "Monitoring, logging and alerting",
      "Backup, recovery and security hardening",
    ],
    capabilities: [
      { title: "Cloud architecture", text: "Designs for AWS, Azure or Google Cloud that match your load, budget and risk." },
      { title: "Delivery pipelines", text: "Automated build, test and deployment with approvals where you want them." },
      { title: "Observability", text: "Dashboards and alerts that tell you something is wrong before users do." },
      { title: "Cost and security review", text: "Practical findings on spend, access and exposure, with a prioritised fix list." },
    ],
    useCases: [
      { title: "Moving off a single server", text: "A staged migration to a resilient cloud setup with minimal downtime." },
      { title: "A deployment pipeline for an existing product", text: "Replacing manual releases with an automated, auditable process." },
      { title: "Environment parity", text: "Reliable staging and production environments built from the same code." },
      { title: "A cloud cost and security review", text: "A clear view of what you run, what it costs and where the risks are." },
    ],
    deliverables: [
      "A documented cloud architecture",
      "Infrastructure code in your repository",
      "CI/CD pipelines",
      "Monitoring dashboards and alerts",
      "Backup and recovery procedures",
      "A runbook and a handover session",
    ],
    tech: ["AWS", "Google Cloud", "Azure", "Terraform", "Docker", "Kubernetes", "GitHub Actions", "Linux", "Prometheus and Grafana"],
    steps: [
      { title: "Assessment", text: "We review the current setup, risks, costs and the way releases happen today." },
      { title: "Target architecture", text: "A design for the environments, networking, access and recovery you need." },
      { title: "Build in code", text: "Infrastructure and pipelines implemented as code and reviewed like any other change." },
      { title: "Migrate and test", text: "A rehearsed migration, load testing and a tested recovery." },
      { title: "Operate and improve", text: "Monitoring, tuning and optional ongoing support." },
    ],
    faqs: [
      {
        q: "Which cloud provider is best?",
        a: "The best one is usually the one your team and the rest of your stack already use. We work with AWS, Azure and Google Cloud and will recommend based on your situation.",
      },
      {
        q: "Can you take over running our infrastructure?",
        a: "We can set up and support it. The scope of any ongoing support is agreed in writing.",
      },
      {
        q: "Will this reduce our cloud costs?",
        a: "Often there are savings, but we do not promise a figure before reviewing your usage.",
      },
    ],
  },
  {
    slug: "ux-product-design",
    name: "UI/UX Design and Product Engineering",
    short: "Interfaces designed with users and built by the same team.",
    layer: "experience",
    icon: "pen",
    summary:
      "We design products people can use without instructions, and the same team builds them, so the interface that was designed is the interface that ships.",
    metaDescription:
      "UI/UX design and product engineering: research, prototypes, design systems and front-end implementation delivered by one team, from first sketch to shipped product.",
    pitch: {
      problem: "The design looks good in a file and falls apart in the build.",
      solution: "One team handles research, design and engineering, so what is designed is what ships, and it gets tested with users on the way.",
    },
    problems: [
      {
        title: "A product people struggle to use",
        text: "Support questions pile up, onboarding drops off and the team debates opinions because nobody has tested the design with users.",
      },
      {
        title: "Design and engineering pulling apart",
        text: "Designs are handed over and reinterpreted. What reaches users is not what was agreed.",
      },
      {
        title: "No shared visual system",
        text: "Every screen is a little different, so the product feels inconsistent and every change takes longer.",
      },
    ],
    approach: [
      { title: "Understand users first", text: "Interviews, journey mapping and a look at how people use what exists, before anything is drawn." },
      { title: "Prototype and test early", text: "Clickable prototypes tested with real users show what works before engineering effort is spent." },
      { title: "Design in the medium it ships in", text: "Designers and engineers work together, with components that exist in both the design file and the code." },
      { title: "Build a system, not just screens", text: "Tokens, components and patterns that keep the product consistent as it grows." },
    ],
    builds: [
      "User research and journey mapping",
      "Wireframes and interactive prototypes",
      "UI design and design systems",
      "Usability testing and iteration",
      "Design-to-code implementation",
      "Product discovery workshops",
    ],
    capabilities: [
      { title: "Research and discovery", text: "Interviews, workshops and analysis that turn assumptions into evidence." },
      { title: "Interaction and visual design", text: "Clear, accessible interfaces with a coherent visual language." },
      { title: "Design systems", text: "A shared library of components, tokens and guidance for your team." },
      { title: "Front-end engineering", text: "The design built accurately, accessibly and performantly." },
    ],
    useCases: [
      { title: "Redesigning a confusing workflow", text: "Simplifying a task that users abandon or need training for." },
      { title: "Designing a new product from scratch", text: "From the first sketches to a tested prototype and a built product." },
      { title: "Creating a design system", text: "A foundation so teams ship consistent interfaces faster." },
      { title: "A discovery sprint", text: "A short, focused engagement to settle what to build before committing to a build." },
    ],
    deliverables: [
      "Research findings and user journeys",
      "Wireframes and clickable prototypes",
      "Visual design and a component library",
      "Usability test results",
      "Production-ready front-end code",
      "Design documentation for your team",
    ],
    tech: ["Figma", "React", "Next.js", "TypeScript", "Tailwind CSS", "Storybook", "Playwright"],
    steps: [
      { title: "Discovery and research", text: "We learn about your users, goals and constraints, and review what exists." },
      { title: "Concepts and flows", text: "We explore options and agree the key flows and structure." },
      { title: "Prototype and test", text: "A clickable prototype tested with real users, then refined." },
      { title: "Visual design and system", text: "Final interface designs and a reusable component library." },
      { title: "Build and refine", text: "The design implemented in code, reviewed against the original and tuned after launch." },
    ],
    faqs: [
      {
        q: "Can you design without building, or build without designing?",
        a: "Yes to both. The work is most effective when one team does both, but we are happy to work with your designers or your developers.",
      },
      {
        q: "How do you test designs?",
        a: "With clickable prototypes and short sessions with people who resemble your users, on the tasks that matter most.",
      },
      {
        q: "Do you produce a brand identity?",
        a: "Our focus is product and interface design. We can extend an existing brand into a product, but a full brand identity is outside our core service.",
      },
    ],
  },
];

export const serviceBySlug = (slug: string) => services.find((s) => s.slug === slug);
export const servicesInLayer = (layer: Layer) => services.filter((s) => s.layer === layer);
