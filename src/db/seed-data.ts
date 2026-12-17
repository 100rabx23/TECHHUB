import type { ProcessStep } from "./schema";

export interface SeedService {
  slug: string;
  code: string;
  title: string;
  category: string;
  division: "enterprise" | "academy";
  shortDescription: string;
  fullDescription: string;
  iconName: string;
  deliverables: string[];
  technologies: string[];
  processSteps: ProcessStep[];
  useCases: string[];
  featured: boolean;
  active: boolean;
  sortOrder: number;
}

export const seedServices: SeedService[] = [
  {
    slug: "web-development",
    code: "A",
    title: "Web Development",
    category: "Engineering",
    division: "enterprise",
    shortDescription:
      "High-performance business websites, corporate portals, e-commerce platforms, and custom React & Next.js web applications.",
    fullDescription:
      "We architect and build fast, accessible, SEO-ready web platforms engineered for longevity. From authoritative corporate websites and investor portals to multi-tenant SaaS dashboards and custom API-driven applications, our web engineering teams deliver clean TypeScript codebases built on modern React and Next.js foundations.",
    iconName: "Globe",
    deliverables: [
      "Business websites",
      "Corporate websites",
      "Portfolio websites",
      "E-commerce websites",
      "Custom web applications",
      "React.js development",
      "Next.js development",
      "Frontend and backend development",
      "API development and integration",
      "Website maintenance",
    ],
    technologies: ["React", "Next.js", "TypeScript", "Node.js", "PostgreSQL", "Tailwind CSS", "REST & GraphQL"],
    processSteps: [
      { title: "Architecture & Discovery", description: "Define information architecture, user flows, API contracts, and Core Web Vitals targets." },
      { title: "Component System & UI Build", description: "Craft modular, responsive React/Next.js interfaces with strict accessibility compliance." },
      { title: "Backend & API Integration", description: "Build typed REST/GraphQL endpoints, relational persistence, and third-party webhooks." },
      { title: "QA, Launch & Maintenance", description: "Automated end-to-end verification, zero-downtime deployment, and ongoing SLA stewardship." },
    ],
    useCases: [
      "Global corporate web presence with multi-region localization",
      "Customer self-service portals integrated with internal ERPs",
      "High-traffic marketing platforms optimized for organic search",
    ],
    featured: true,
    active: true,
    sortOrder: 1,
  },
  {
    slug: "mobile-app-development",
    code: "B",
    title: "Mobile App Development",
    category: "Engineering",
    division: "enterprise",
    shortDescription:
      "Native Android and iOS applications plus cross-platform Flutter and React Native products built for reliability.",
    fullDescription:
      "We design and engineer mobile applications that feel effortless on every screen. Whether your roadmap calls for native Android and iOS capabilities or unified cross-platform delivery via Flutter and React Native, we handle offline sync, secure authentication, push infrastructure, store releases, and long-term maintenance.",
    iconName: "Smartphone",
    deliverables: [
      "Android applications",
      "iOS applications",
      "Cross-platform applications",
      "Flutter development",
      "React Native development",
      "Custom mobile applications",
      "App maintenance and support",
    ],
    technologies: ["Flutter", "React Native", "Swift", "Kotlin", "TypeScript", "Firebase", "PostgreSQL"],
    processSteps: [
      { title: "Product Scoping & Prototyping", description: "Map device capabilities, offline requirements, and interactive Figma mobile flows." },
      { title: "Core App Engineering", description: "Build modular screens, state management, secure token storage, and native bridges." },
      { title: "Device Matrix Testing", description: "Verify frame rates, battery efficiency, and edge-case network resilience across OS versions." },
      { title: "Store Release & Monitoring", description: "App Store & Play Store compliance, crash telemetry, and continuous OS compatibility updates." },
    ],
    useCases: [
      "Field workforce & logistics dispatch mobile companions",
      "Consumer booking, loyalty, and fintech companion apps",
      "Telemedicine and campus communication apps",
    ],
    featured: true,
    active: true,
    sortOrder: 2,
  },
  {
    slug: "software-development",
    code: "C",
    title: "Software Development",
    category: "Enterprise Systems",
    division: "enterprise",
    shortDescription:
      "Tailored enterprise software including CRM, ERP, inventory, billing, HR, school/college systems, and workflow automation.",
    fullDescription:
      "Off-the-shelf software forces organizations to bend their operations around rigid templates. We engineer custom software systems modeled directly on your operational rules—covering multi-branch ERPs, custom CRMs, automated billing engines, inventory control, HR portals, and complete academic institution management suites.",
    iconName: "Code2",
    deliverables: [
      "Custom software solutions",
      "CRM development",
      "ERP systems",
      "Inventory management software",
      "Billing and accounting software",
      "HR management systems",
      "School and college management systems",
      "Business automation software",
    ],
    technologies: ["Java", "Python", "Node.js", "PostgreSQL", "Next.js", "Docker", "Redis"],
    processSteps: [
      { title: "Domain & Workflow Mapping", description: "Audit internal processes, approval hierarchies, compliance rules, and legacy spreadsheets." },
      { title: "Relational Schema & Core Logic", description: "Design normalized PostgreSQL schemas, role-based access controls, and audit trails." },
      { title: "Iterative Module Delivery", description: "Ship functional modules in bi-weekly increments for stakeholder validation." },
      { title: "Data Migration & Rollout", description: "Clean legacy imports, staff onboarding, and long-term feature evolution." },
    ],
    useCases: [
      "Multi-warehouse inventory & GST/tax-ready billing platforms",
      "University student information, admissions, and grading ERPs",
      "Custom B2B sales CRM with automated quotation approvals",
    ],
    featured: true,
    active: true,
    sortOrder: 3,
  },
  {
    slug: "ui-ux-product-design",
    code: "D",
    title: "UI/UX & Product Design",
    category: "Design",
    division: "enterprise",
    shortDescription:
      "Human-centered web, mobile, and SaaS product design, interactive Figma prototypes, enterprise dashboards, and design systems.",
    fullDescription:
      "Great engineering deserves clarity at the surface. Our product designers translate complex enterprise workflows into intuitive interfaces, reusable Figma component libraries, interactive click-through prototypes, and cohesive brand design systems that accelerate both user adoption and frontend development.",
    iconName: "PenTool",
    deliverables: [
      "Website UI/UX design",
      "Mobile application design",
      "SaaS product design",
      "Wireframing and prototyping",
      "Dashboard design",
      "Figma design",
      "Brand identity and design systems",
    ],
    technologies: ["Figma", "Design Tokens", "Interactive Prototyping", "WCAG Accessibility", "Storybook"],
    processSteps: [
      { title: "User Research & Flows", description: "Clarify user personas, task bottlenecks, and information hierarchy." },
      { title: "Wireframes & Prototypes", description: "Validate layout logic and navigation early with clickable low-to-mid fidelity flows." },
      { title: "Visual System & Components", description: "Craft typography scales, color tokens, and responsive component variants in Figma." },
      { title: "Engineering Handoff", description: "Developer-ready specs, states, micro-interaction notes, and design QA." },
    ],
    useCases: [
      "Redesigning dense legacy B2B dashboards for faster task completion",
      "Creating a unified design system across web and mobile product lines",
      "Investor-ready interactive SaaS prototypes prior to full engineering",
    ],
    featured: true,
    active: true,
    sortOrder: 4,
  },
  {
    slug: "cloud-devops-solutions",
    code: "E",
    title: "Cloud & DevOps Solutions",
    category: "Infrastructure",
    division: "enterprise",
    shortDescription:
      "AWS, Microsoft Azure, and Google Cloud infrastructure, migrations, CI/CD automation, Docker, Kubernetes, and server management.",
    fullDescription:
      "Modern software demands resilient, automated infrastructure. Our cloud architects and DevOps engineers design fault-tolerant architectures across AWS, Azure, and Google Cloud—implementing Infrastructure as Code, containerized Kubernetes workloads, zero-downtime CI/CD pipelines, and proactive server observability.",
    iconName: "Cloud",
    deliverables: [
      "Cloud infrastructure",
      "AWS services",
      "Microsoft Azure",
      "Google Cloud",
      "Cloud migration",
      "Server management",
      "CI/CD automation",
      "Docker and Kubernetes",
      "Hosting and deployment",
    ],
    technologies: ["AWS", "Microsoft Azure", "Google Cloud", "Docker", "Kubernetes", "Terraform", "GitHub Actions"],
    processSteps: [
      { title: "Infrastructure Audit", description: "Review workload topology, single points of failure, latency, and cloud spend." },
      { title: "IaC & Containerization", description: "Package services with Docker and codify networks, IAM, and clusters via Terraform." },
      { title: "CI/CD & Observability", description: "Automate build/test/deploy pipelines alongside centralized logs and alerting." },
      { title: "Managed Operations", description: "Continuous patching, autoscaling tuning, backup drills, and cost optimization." },
    ],
    useCases: [
      "Zero-downtime migration from single-VPS hosting to managed Kubernetes",
      "Multi-environment CI/CD automation with staging previews and rollbacks",
      "High-availability cloud architecture for regulated financial or health apps",
    ],
    featured: true,
    active: true,
    sortOrder: 5,
  },
  {
    slug: "cybersecurity",
    code: "F",
    title: "Cybersecurity",
    category: "Security",
    division: "enterprise",
    shortDescription:
      "Website and application security, security audits, vulnerability assessments, penetration testing, data protection, and monitoring.",
    fullDescription:
      "Security cannot be an afterthought bolted on after release. Our security engineers conduct rigorous web and application security reviews, OWASP-aligned vulnerability assessments, manual and automated penetration testing, encryption hardening, and continuous monitoring to protect your systems and customer trust.",
    iconName: "ShieldCheck",
    deliverables: [
      "Website security",
      "Application security",
      "Security audits",
      "Vulnerability assessments",
      "Penetration testing",
      "Data protection",
      "Security monitoring",
      "Security consultation",
    ],
    technologies: ["OWASP ASVS", "SAST/DAST", "TLS / mTLS", "IAM Hardening", "WAF", "SIEM Monitoring"],
    processSteps: [
      { title: "Threat Modeling & Scoping", description: "Identify critical data assets, authentication boundaries, and attack surfaces." },
      { title: "Assessment & Pen-Testing", description: "Execute static code review, dependency audits, and controlled exploitation checks." },
      { title: "Remediation Blueprint", description: "Deliver prioritized, reproducible findings with concrete code and config patches." },
      { title: "Verification & Monitoring", description: "Re-test remediated paths and configure continuous alerting and WAF rules." },
    ],
    useCases: [
      "Pre-launch penetration testing for SaaS, fintech, and e-commerce platforms",
      "Hardening authentication, RBAC, and API rate-limiting layers",
      "Executive security posture audits for enterprise procurement readiness",
    ],
    featured: true,
    active: true,
    sortOrder: 6,
  },
  {
    slug: "ai-automation",
    code: "G",
    title: "AI & Automation",
    category: "Intelligence",
    division: "enterprise",
    shortDescription:
      "AI-powered applications, custom chatbots, intelligent workflow automation, machine learning solutions, and AI API integrations.",
    fullDescription:
      "We help organizations move beyond AI hype into dependable production workflows. From retrieval-augmented customer support assistants and document extraction pipelines to custom machine learning models and automated internal operations, we build AI systems with guardrails, observability, and deterministic fallbacks.",
    iconName: "Bot",
    deliverables: [
      "AI-powered applications",
      "AI chatbot development",
      "Business process automation",
      "AI integration",
      "Machine learning solutions",
      "Intelligent workflow automation",
      "Custom AI tools",
    ],
    technologies: ["Python", "TypeScript", "LLM APIs", "Vector Search", "RAG Pipelines", "FastAPI", "PostgreSQL pgvector"],
    processSteps: [
      { title: "Use-Case & ROI Assessment", description: "Identify repetitive operational bottlenecks suited for AI or deterministic automation." },
      { title: "Data & Guardrail Design", description: "Structure knowledge bases, prompt evaluation harnesses, and PII safety controls." },
      { title: "Model & Workflow Integration", description: "Connect AI agents and ML pipelines directly to your CRM, ERP, or helpdesk." },
      { title: "Evaluation & Governance", description: "Monitor accuracy, latency, token budgets, and human-in-the-loop escalation." },
    ],
    useCases: [
      "Internal knowledge assistant grounded in company SOPs and documentation",
      "Automated invoice/document parsing synced into accounting software",
      "24/7 context-aware customer support triage integrated with ticketing systems",
    ],
    featured: true,
    active: true,
    sortOrder: 7,
  },
  {
    slug: "digital-marketing",
    code: "H",
    title: "Digital Marketing",
    category: "Growth",
    division: "enterprise",
    shortDescription:
      "Technical SEO, social media marketing, Google Ads, performance campaigns, content, email automation, and web analytics.",
    fullDescription:
      "Technology achieves its full potential when paired with measurable market visibility. Our growth specialists unite technical SEO, high-intent search and social campaigns, conversion tracking, lifecycle email marketing, and clean analytics instrumentation to build sustainable digital acquisition channels.",
    iconName: "TrendingUp",
    deliverables: [
      "Search engine optimization (SEO)",
      "Social media marketing",
      "Google Ads",
      "Performance marketing",
      "Content marketing",
      "Email marketing",
      "Website analytics",
      "Online brand growth",
    ],
    technologies: ["Technical SEO", "Google Analytics 4", "Search Console", "Google Ads", "Schema.org", "CRM Automation"],
    processSteps: [
      { title: "Technical & Funnel Audit", description: "Inspect crawlability, Core Web Vitals, conversion tracking, and search intent gaps." },
      { title: "Channel Strategy", description: "Align organic content pillars, paid acquisition targets, and lifecycle email journeys." },
      { title: "Campaign Execution", description: "Launch structured ad groups, landing pages, and technical schema optimizations." },
      { title: "Attribution & Iteration", description: "Transparent reporting on cost-per-lead, organic rankings, and conversion velocity." },
    ],
    useCases: [
      "Technical SEO overhaul for B2B SaaS and multi-location service brands",
      "Lead-generation Google Ads paired with custom conversion landing pages",
      "Full-funnel analytics and CRM attribution setup",
    ],
    featured: false,
    active: true,
    sortOrder: 8,
  },
  {
    slug: "it-consulting-support",
    code: "I",
    title: "IT Consulting & Support",
    category: "Advisory",
    division: "enterprise",
    shortDescription:
      "IT strategy consulting, infrastructure management, system integration, database administration, maintenance, and IT outsourcing.",
    fullDescription:
      "Gain senior technical leadership without the overhead of building every function from scratch. We advise leadership teams on technology roadmaps, vendor evaluation, legacy modernization, cross-system integration, and provide dedicated engineering capacity and ongoing technical support.",
    iconName: "Headphones",
    deliverables: [
      "IT strategy consulting",
      "Technology consulting",
      "IT infrastructure management",
      "Technical support",
      "Software maintenance",
      "System integration",
      "Database management",
      "IT outsourcing",
    ],
    technologies: ["Enterprise Architecture", "API Middleware", "ITSM", "Monitoring", "Dedicated Engineering Pods"],
    processSteps: [
      { title: "Landscape Assessment", description: "Evaluate existing systems, technical debt, licensing costs, and team bottlenecks." },
      { title: "Roadmap & Governance", description: "Deliver a phased modernization and integration plan tied to business priorities." },
      { title: "Integration & Support Onboarding", description: "Establish ticketing SLAs, escalation paths, and dedicated engineering pods." },
      { title: "Continuous Stewardship", description: "Quarterly architecture reviews, proactive patching, and capacity scaling." },
    ],
    useCases: [
      "Fractional CTO & architecture guidance for scaling organizations",
      "Connecting fragmented CRM, ERP, and billing tools via reliable middleware",
      "Dedicated multi-tier maintenance for business-critical software",
    ],
    featured: false,
    active: true,
    sortOrder: 9,
  },
  {
    slug: "data-database-solutions",
    code: "J",
    title: "Data & Database Solutions",
    category: "Data",
    division: "enterprise",
    shortDescription:
      "Database architecture, query optimization, data migration, analytics pipelines, business intelligence, and executive dashboards.",
    fullDescription:
      "Slow queries and siloed spreadsheets stall decision-making. Our data engineers design clean relational and analytical schemas, optimize high-load PostgreSQL/MySQL/MongoDB clusters, execute zero-loss migrations, and build interactive BI dashboards and automated reporting systems.",
    iconName: "Database",
    deliverables: [
      "Database design",
      "Database optimization",
      "Data analytics",
      "Business intelligence",
      "Dashboard development",
      "Data migration",
      "Reporting systems",
    ],
    technologies: ["PostgreSQL", "MySQL", "MongoDB", "Python", "ETL Pipelines", "Power BI / Custom BI"],
    processSteps: [
      { title: "Data Audit & Profiling", description: "Analyze table growth, slow query plans, indexing gaps, and fragmented sources." },
      { title: "Schema & Pipeline Design", description: "Architect normalized operational schemas and reliable ETL/ELT workflows." },
      { title: "Migration & Tuning", description: "Execute checksum-verified migrations, partitioning, and index optimization." },
      { title: "BI & Executive Reporting", description: "Deliver self-service dashboards with role-based filtering and scheduled exports." },
    ],
    useCases: [
      "Eliminating reporting bottlenecks on multi-million-row operational databases",
      "Unified executive BI portal consolidating sales, inventory, and finance data",
      "Legacy database migration to managed PostgreSQL on AWS or Azure",
    ],
    featured: false,
    active: true,
    sortOrder: 10,
  },
  {
    slug: "ecommerce-solutions",
    code: "K",
    title: "E-commerce Solutions",
    category: "Commerce",
    division: "enterprise",
    shortDescription:
      "Shopify, WooCommerce, and custom headless online stores with payment gateways, inventory sync, and conversion optimization.",
    fullDescription:
      "We build online commerce platforms engineered for speed, trust, and operational scale. Whether launching a custom headless storefront, extending Shopify Plus, or integrating WooCommerce with real-time ERP inventory and multi-currency payment gateways, we streamline the entire buyer-to-fulfillment journey.",
    iconName: "ShoppingCart",
    deliverables: [
      "Shopify development",
      "WooCommerce development",
      "Custom online stores",
      "Payment gateway integration",
      "Inventory integration",
      "Order management",
      "E-commerce optimization",
    ],
    technologies: ["Next.js Commerce", "Shopify", "WooCommerce", "Stripe", "Razorpay", "PostgreSQL"],
    processSteps: [
      { title: "Catalog & Checkout Strategy", description: "Design frictionless product discovery, variant logic, and localized payment flows." },
      { title: "Storefront Engineering", description: "Build responsive, fast-loading product and checkout experiences." },
      { title: "ERP & Fulfillment Sync", description: "Integrate payment gateways, shipping carriers, tax engines, and warehouse stock." },
      { title: "Conversion Optimization", description: "Continuous speed tuning, checkout telemetry, and SEO structured data." },
    ],
    useCases: [
      "D2C brand storefronts with multi-currency checkout and loyalty tiers",
      "B2B wholesale ordering portals with tiered pricing and invoice terms",
      "Real-time inventory sync between physical warehouses and online stores",
    ],
    featured: false,
    active: true,
    sortOrder: 11,
  },
  {
    slug: "internship-training-programs",
    code: "L",
    title: "Internship & Training Programs",
    category: "Academy Division",
    division: "academy",
    shortDescription:
      "Dedicated technical training & industry internship division covering full-stack, Python, Java, React, UI/UX, and cybersecurity.",
    fullDescription:
      "Operated as a dedicated business division—SerabTech Academy—we bridge the gap between university classrooms and real-world software engineering. Students, graduates, and corporate teams train on production workflows, collaborate on live industry projects under senior engineer mentorship, and complete verified assessments and internship certifications.",
    iconName: "GraduationCap",
    deliverables: [
      "Web development internships",
      "Full-stack development training",
      "Python programming",
      "Java programming",
      "React development",
      "UI/UX design training",
      "Cybersecurity training",
      "Live industry projects",
      "University internship programs",
      "Internship certificates and assessments",
    ],
    technologies: ["React", "Next.js", "Python", "Java", "Figma", "Git & CI/CD", "AppSec"],
    processSteps: [
      { title: "Skill Assessment & Track Placement", description: "Evaluate foundational programming or design readiness and assign an engineering track." },
      { title: "Guided Curriculum & Code Reviews", description: "Hands-on workshops led by practicing full-stack, cloud, and security engineers." },
      { title: "Live Industry Project Sprint", description: "Build and ship real modules using Git workflows, issue tracking, and automated tests." },
      { title: "Evaluation & Certification", description: "Technical capstone review, competency rubric, and verifiable completion certificates." },
    ],
    useCases: [
      "University MoU semester internship cohorts with structured evaluations",
      "Final-year student full-stack and cybersecurity project mentorship",
      "Corporate engineering upskilling bootcamps in React, Python, or Cloud",
    ],
    featured: true,
    active: true,
    sortOrder: 12,
  },
];

export const seedProjects = [
  {
    slug: "veridian-cloud-erp-platform",
    title: "Unified Multi-Warehouse ERP & Billing Suite",
    industry: "Manufacturing",
    category: "Software Development",
    isDemo: true,
    technologies: ["Next.js", "TypeScript", "Node.js", "PostgreSQL", "Docker", "AWS"],
    summary:
      "Demonstration architecture showcasing a multi-branch inventory, procurement, and automated tax-ready invoicing platform for distributed manufacturing teams.",
    challenge:
      "Mid-sized manufacturers often juggle disconnected spreadsheets for warehouse stock, supplier purchase orders, and finance reconciliation, creating stockouts and delayed month-end reporting.",
    solution:
      "Engineered a role-based web ERP with real-time ledger entries, barcode-ready stock transfers, automated reorder alerts, and PDF invoice generation backed by ACID-compliant PostgreSQL transactions.",
    architectureNotes:
      "Modular REST API layer with optimistic UI updates, row-level branch isolation, and containerized deployment ready for AWS ECS or Kubernetes.",
    outcomes: [
      "Single source of truth across procurement, stock, and billing",
      "Audit-logged inventory adjustments and approval workflows",
      "Sub-second filtered reporting across multi-year ledger records",
    ],
    featured: true,
    published: true,
  },
  {
    slug: "pulsehealth-telemedicine-portal",
    title: "PulseCare Telehealth & Patient Scheduling System",
    industry: "Healthcare",
    category: "Web & Mobile Engineering",
    isDemo: true,
    technologies: ["React", "Next.js", "Flutter", "Python", "PostgreSQL", "Azure"],
    summary:
      "Concept demonstration of a responsive patient portal and cross-platform clinic companion supporting appointment booking, encrypted messaging, and digital prescriptions.",
    challenge:
      "Regional clinics need frictionless appointment scheduling and follow-up access while preserving strict access boundaries around patient records.",
    solution:
      "Designed a WCAG-accessible patient web portal alongside a Flutter clinician mobile view, featuring role-scoped record access, automated appointment reminders, and structured audit trails.",
    architectureNotes:
      "Separated identity/session boundary, encrypted object storage for clinical attachments, and strict RBAC enforcement on every API endpoint.",
    outcomes: [
      "Streamlined online triage and specialist slot booking",
      "Unified clinician schedule view across web and mobile",
      "Built-in security audit logging for every record view",
    ],
    featured: true,
    published: true,
  },
  {
    slug: "edusphere-campus-management",
    title: "EduSphere University & College Management ERP",
    industry: "Education",
    category: "Software Development",
    isDemo: true,
    technologies: ["React", "Java", "PostgreSQL", "Docker", "Figma"],
    summary:
      "Demonstration campus platform unifying student admissions, attendance, coursework, fee billing, and faculty assessment workflows.",
    challenge:
      "Colleges and training institutes frequently rely on fragmented legacy portals for admissions, fee collection, and academic grading.",
    solution:
      "Created a cohesive campus suite with dedicated portals for administrators, faculty, and students, complete with automated fee receipts, timetable conflict checks, and transcript exports.",
    architectureNotes:
      "Clean domain-driven backend services paired with a unified Figma design system for high accessibility across desktop and mobile browsers.",
    outcomes: [
      "Centralized academic lifecycle from admissions to certification",
      "Self-service fee payments and downloadable digital receipts",
      "Real-time department attendance and assessment dashboards",
    ],
    featured: true,
    published: true,
  },
  {
    slug: "aether-commerce-headless-storefront",
    title: "Aether Headless Multi-Currency Commerce Platform",
    industry: "E-commerce",
    category: "E-commerce Solutions",
    isDemo: true,
    technologies: ["Next.js", "TypeScript", "Shopify", "PostgreSQL", "Tailwind CSS"],
    summary:
      "Concept demonstration of an edge-rendered headless e-commerce storefront with instant search, multi-currency pricing, and real-time inventory synchronization.",
    challenge:
      "High-growth retail brands face sluggish page loads and rigid checkout constraints when relying solely on heavily customized monolithic themes.",
    solution:
      "Built a Next.js App Router storefront integrated with headless catalog APIs, Stripe payment intents, webhook-driven inventory reservation, and structured product schema markup.",
    architectureNotes:
      "Incremental static product pages combined with dynamic cart/inventory edge routes for fast Core Web Vitals.",
    outcomes: [
      "Instant catalog filtering with SEO-friendly URLs",
      "Webhook-verified order and payment state synchronization",
      "Mobile-first checkout UX engineered for conversion clarity",
    ],
    featured: true,
    published: true,
  },
  {
    slug: "sentinel-ai-support-copilot",
    title: "Sentinel AI Knowledge Assistant & Ticket Triage",
    industry: "Startups",
    category: "AI & Automation",
    isDemo: true,
    technologies: ["Python", "Next.js", "PostgreSQL", "Docker", "Kubernetes"],
    summary:
      "Demonstration intelligent workflow platform indexing internal documentation to draft grounded support responses and automate CRM ticket routing.",
    challenge:
      "Growing SaaS support teams spend significant engineering hours answering repetitive configuration questions that already exist across technical docs.",
    solution:
      "Implemented a retrieval-augmented knowledge pipeline with source citations, confidence thresholds, PII redaction filters, and seamless escalation to human engineers.",
    architectureNotes:
      "Hybrid keyword + vector retrieval inside PostgreSQL paired with strict evaluation harnesses and rate-limited API gateways.",
    outcomes: [
      "Source-cited answers grounded strictly in approved documentation",
      "Automated category classification and priority routing",
      "Human-in-the-loop approval before sensitive account actions",
    ],
    featured: true,
    published: true,
  },
  {
    slug: "finledger-treasury-analytics",
    title: "FinLedger Executive BI & Reconciliation Portal",
    industry: "Finance",
    category: "Data & Database Solutions",
    isDemo: true,
    technologies: ["TypeScript", "Python", "PostgreSQL", "AWS", "Figma"],
    summary:
      "Concept demonstration of an automated financial reconciliation pipeline and executive reporting dashboard with anomaly flagging.",
    challenge:
      "Finance operations teams waste days reconciling payment gateway settlements against internal accounting exports manually.",
    solution:
      "Designed an automated ingestion and matching engine in Python + PostgreSQL feeding an executive dashboard with drill-down variance views and CSV/PDF audit exports.",
    architectureNotes:
      "Idempotent ingestion workers, partitioned transaction tables, and strict read-only RBAC for auditors.",
    outcomes: [
      "Automated daily settlement matching across payment sources",
      "Clear variance alerts for unmatched fees or delayed payouts",
      "Exportable audit packages with full lineage traceability",
    ],
    featured: false,
    published: true,
  },
];

export const seedCaseStudies = [
  {
    slug: "modernizing-enterprise-erp-cloud-architecture",
    title: "Reference Architecture: Migrating Legacy Monolithic ERP to Cloud-Native Microservices",
    industry: "Manufacturing",
    clientType: "Enterprise Demonstration Blueprint",
    isDemo: true,
    summary:
      "How our engineering framework transitions tightly coupled on-premise ERP workloads into containerized, high-availability cloud services without disrupting daily plant operations.",
    challenge:
      "Legacy single-server ERP deployments create downtime risks during updates, struggle during peak month-end reporting, and lack modern API capabilities for mobile or partner integrations.",
    approach:
      "Using the Strangler Fig pattern, we decouple high-churn modules—starting with inventory APIs and reporting—into containerized Node.js/Java services backed by managed PostgreSQL read replicas.",
    solution:
      "Containerized services orchestrated via Kubernetes with automated CI/CD blue-green deployments, centralized OpenTelemetry logging, and role-scoped REST gateways.",
    deliverables: [
      "Domain boundary & data migration blueprint",
      "Docker + Kubernetes infrastructure templates",
      "API gateway & RBAC authentication layer",
      "Zero-downtime cutover runbook",
    ],
    technologies: ["Java", "Node.js", "PostgreSQL", "Docker", "Kubernetes", "AWS"],
    published: true,
  },
  {
    slug: "zero-trust-web-application-hardening",
    title: "Security Blueprint: End-to-End Hardening & Penetration Testing for Multi-Tenant SaaS",
    industry: "Finance",
    clientType: "SaaS & FinTech Demonstration Blueprint",
    isDemo: true,
    summary:
      "A structured OWASP ASVS security engineering workflow covering tenant isolation, API rate limiting, secret governance, and automated vulnerability verification.",
    challenge:
      "Rapidly built SaaS MVPs often accumulate authorization gaps (IDOR), overly permissive CORS policies, unvalidated webhook payloads, and exposed dependency vulnerabilities.",
    approach:
      "We pair automated SAST/DAST scanning in CI/CD with manual security testing focused on business-logic flaws, session lifecycle integrity, and database tenant boundaries.",
    solution:
      "Enforced strict schema validation, signed HTTP-only sessions, parameterized ORM queries, CSP headers, and automated dependency patching pipelines.",
    deliverables: [
      "OWASP-aligned threat model & audit report",
      "Automated CI security gate configuration",
      "RBAC & tenant-isolation verification suite",
      "WAF & security monitoring playbook",
    ],
    technologies: ["Next.js", "TypeScript", "PostgreSQL", "OWASP", "Cloudflare / AWS WAF"],
    published: true,
  },
  {
    slug: "omnichannel-commerce-erp-integration",
    title: "Commerce Blueprint: Unifying Headless Storefronts with Real-Time Warehouse Inventory",
    industry: "E-commerce",
    clientType: "Retail & D2C Demonstration Blueprint",
    isDemo: true,
    summary:
      "Eliminating overselling and manual order entry by connecting Next.js headless storefronts directly to warehouse stock and payment settlement pipelines.",
    challenge:
      "Batch inventory syncs running once every few hours cause overselling during flash promotions and create customer support backlogs.",
    approach:
      "Event-driven webhook consumers update reserved stock atomically inside PostgreSQL while edge-cached catalog pages keep storefront browsing instantaneous.",
    solution:
      "Sub-second Next.js storefront integrated with Stripe/Razorpay webhooks, automated shipping label dispatch, and an executive order operations console.",
    deliverables: [
      "Headless storefront UI & Figma system",
      "Idempotent payment & inventory webhook engine",
      "Order management & returns dashboard",
      "Technical SEO & structured product schema",
    ],
    technologies: ["Next.js", "React", "Shopify", "PostgreSQL", "Stripe", "Tailwind CSS"],
    published: true,
  },
  {
    slug: "university-industry-internship-framework",
    title: "Academy Blueprint: Scaling Industry-Ready Full-Stack & Security Cohorts for Universities",
    industry: "Education",
    clientType: "Academic & Corporate Training Blueprint",
    isDemo: true,
    summary:
      "How SerabTech Academy structures 8-to-16 week guided internship tracks where learners ship production-grade software under practicing engineering mentors.",
    challenge:
      "Traditional academic curricula often lack exposure to version control workflows, relational database modeling, automated testing, and cloud deployment.",
    approach:
      "Cohorts follow realistic agile sprints—starting from Figma wireframes and PostgreSQL schema design through pull-request code reviews and live cloud staging.",
    solution:
      "Structured curriculum tracks across Web, Python, Java, React, UI/UX, and Cybersecurity, culminating in rubric-graded capstone assessments and verified credentials.",
    deliverables: [
      "Track-specific syllabus & lab repositories",
      "Mentor code-review & sprint ceremonies",
      "Capstone project deployment environment",
      "Individual skill assessment & internship certificate",
    ],
    technologies: ["React", "Python", "Java", "Figma", "GitHub", "Docker"],
    published: true,
  },
];

export const seedBlogPosts = [
  {
    slug: "designing-resilient-nextjs-enterprise-architectures",
    title: "Designing Resilient Next.js Architectures for Enterprise Web Platforms",
    category: "Engineering",
    excerpt:
      "Practical patterns for combining server-rendered performance, strict TypeScript boundaries, and relational database integrity in modern enterprise web apps.",
    content: `Modern enterprise web applications face a dual mandate: consumer-grade speed for end users and strict maintainability for engineering teams working across years of product evolution.

### 1. Keep Data Boundaries Explicit
Every API route and Server Action should validate inputs at the boundary using typed schemas before touching your persistence layer. Sharing validation rules between client forms and backend handlers eliminates silent contract drift.

### 2. Choose Relational Integrity by Default
While document stores excel for unstructured telemetry, most business software—CRMs, ERPs, billing engines, and portals—relies on transactional consistency. Modeling entities cleanly in PostgreSQL with explicit foreign keys and JSONB only where schema flexibility is genuinely required prevents costly data-cleanup projects later.

### 3. Build Accessibility and SEO Into the Design System
Semantic landmarks, keyboard-navigable menus, predictable heading hierarchies, and metadata generation belong inside reusable layout primitives rather than being patched onto pages right before launch.`,
    authorName: "Arjun Mehta",
    authorRole: "Principal Systems Architect",
    readTime: "6 min read",
    tags: ["Next.js", "TypeScript", "Architecture", "PostgreSQL"],
    published: true,
  },
  {
    slug: "zero-downtime-cloud-migration-checklist",
    title: "A Practical Zero-Downtime Checklist for Cloud & Kubernetes Migrations",
    category: "Cloud & DevOps",
    excerpt:
      "How engineering teams move legacy workloads to AWS, Azure, or Google Cloud cleanly—covering DNS cutovers, database replication, and rollback safety.",
    content: `Migrating production applications to managed cloud infrastructure fails most often when teams treat cutover day as a big-bang event instead of a rehearsed sequence.

### Rehearse Infrastructure as Code Early
Define VPCs, IAM roles, managed databases, and container manifests in version-controlled Terraform or Pulumi modules. Every staging environment should mirror production topology.

### Decouple Database Replication From DNS Cutover
Lower DNS TTL values 48 hours ahead of migration, establish continuous logical replication to the target PostgreSQL cluster, and verify application connection pooling before shifting live traffic.

### Automate Health Probes and Rollbacks
Every container rollout should expose readiness endpoints verifying database connectivity and dependency health, ensuring Kubernetes or your load balancer never routes traffic to a cold or misconfigured instance.`,
    authorName: "Elena Rostova",
    authorRole: "Lead Cloud & DevOps Engineer",
    readTime: "5 min read",
    tags: ["AWS", "Kubernetes", "Docker", "DevOps"],
    published: true,
  },
  {
    slug: "practical-application-security-beyond-checklists",
    title: "Application Security Beyond Compliance Checklists: What Pen-Tests Actually Catch",
    category: "Cybersecurity",
    excerpt:
      "Automated scanners miss business-logic flaws. Here are the authorization, rate-limiting, and session-design patterns we verify in every audit.",
    content: `Running an automated vulnerability scanner is a helpful baseline, but real-world application breaches frequently exploit business-logic assumptions that scanners cannot infer.

### Broken Object-Level Authorization (IDOR)
Always scope database reads and updates by both the authenticated user identity and tenant/role ownership—never trust client-supplied record IDs alone.

### Session Hygiene & Brute-Force Resilience
Use HTTP-only, SameSite-strict cookies for administrative sessions, enforce rate limits on login and enquiry endpoints, and hash passwords with strong memory/cost factors.

### Defense-in-Depth Headers & Input Validation
Combine strict server-side Zod validation with Content Security Policy headers, parameterized queries, and minimal error disclosures in production responses.`,
    authorName: "Vikram Nair",
    authorRole: "Head of Application Security",
    readTime: "7 min read",
    tags: ["Cybersecurity", "Penetration Testing", "OWASP", "RBAC"],
    published: true,
  },
  {
    slug: "production-ai-workflows-with-guardrails",
    title: "Moving AI Chatbots & Automation From Prototype to Dependable Production",
    category: "AI & Automation",
    excerpt:
      "Why deterministic workflows, grounded retrieval, and evaluation harnesses separate reliable business AI tools from fragile demos.",
    content: `Connecting an LLM API takes an afternoon; making an AI-powered assistant dependable inside customer support or internal operations takes disciplined systems engineering.

### Ground Responses in Approved Sources
Use retrieval-augmented generation (RAG) over curated internal knowledge bases and surface source citations so reviewers can verify every claim.

### Pair AI With Deterministic Guardrails
Never let an unverified model output mutate financial ledgers or customer permissions directly. Route structured tool calls through strict schema validation and human approval thresholds.

### Measure Cost, Latency, and Failure Modes
Log retrieval precision, fallback rates, and token consumption continuously so product teams can improve prompts and indexing based on real usage.`,
    authorName: "Dr. Priya Kulkarni",
    authorRole: "AI Solutions Lead",
    readTime: "5 min read",
    tags: ["AI", "Automation", "Python", "RAG"],
    published: true,
  },
  {
    slug: "design-systems-that-accelerate-engineering",
    title: "How Tokenized Figma Design Systems Cut Product Delivery Cycles",
    category: "UI/UX Design",
    excerpt:
      "Bridging the gap between design and frontend teams with shared spacing, typography, and accessible component contracts.",
    content: `Design inconsistency rarely stems from a lack of talent—it stems from treating every new screen as a bespoke illustration instead of composing a shared system.

### Define Tokens Before Screens
Establish typographic scales, semantic surface colors, border radii, and spacing steps in Figma variables mirrored 1:1 in Tailwind CSS theme tokens.

### Document Interactive States Upfront
Every button, table, modal, and form input needs explicit hover, focus-visible, loading, empty, and error states before engineering begins.

### Prototype Real Edge Cases
Testing layouts with realistic long enterprise names, multi-currency numbers, and dense data tables prevents late-stage UI regressions.`,
    authorName: "Maya Lin",
    authorRole: "Principal Product Designer",
    readTime: "4 min read",
    tags: ["Figma", "Design Systems", "UI/UX", "Tailwind CSS"],
    published: true,
  },
  {
    slug: "bridging-university-to-industry-engineering",
    title: "Bridging the Campus-to-Industry Gap Through Live Project Internships",
    category: "Academy & Training",
    excerpt:
      "Why hands-on code reviews, Git collaboration, and real architectural constraints prepare students far better than isolated syntax exercises.",
    content: `Graduates entering software teams rarely struggle with basic syntax—they struggle with navigating multi-file codebases, reading error logs, writing clean APIs, and collaborating through pull requests.

### Learning Inside Production Workflows
At SerabTech Academy, interns work in structured sprint cycles: scoping tickets, designing relational schemas, reviewing peer code, and deploying tested builds.

### Mentorship From Practicing Engineers
Guidance from active full-stack, cloud, and cybersecurity practitioners exposes learners to real trade-offs—like performance vs. readability and security vs. convenience.

### Verified Competency Assessments
Instead of attendance-only certificates, every graduate completes a rubric-based technical evaluation and deployed capstone demonstration.`,
    authorName: "Rohan Deshmukh",
    authorRole: "Director, SerabTech Academy",
    readTime: "5 min read",
    tags: ["Internships", "Full-Stack", "Training", "Careers"],
    published: true,
  },
];
