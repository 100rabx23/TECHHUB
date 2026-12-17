export const siteConfig = {
  name: process.env.NEXT_PUBLIC_COMPANY_NAME || "SerabTech",
  legalName: "SerabTech Pvt. Ltd.",
  tagline: "Engineering Digital Solutions. Empowering Businesses.",
  subtitle:
    "We help businesses innovate, build, secure and scale through powerful technology solutions.",
  description:
    "Full-service international IT solutions and digital transformation partner delivering custom web and mobile applications, enterprise software, cloud infrastructure, cybersecurity, AI automation, and specialized technical training.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://serabtech.in",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "info@serabtech.in",
  hrEmail: "hr@serabtech.in",
  careersEmail: "hr@serabtech.in",
  academyEmail: "hr@serabtech.in",
  phone: process.env.NEXT_PUBLIC_CONTACT_PHONE || "",
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "",
  whatsappDefaultMessage:
    "Hello SerabTech team, I would like to discuss a technology project.",
  headquarters: {
    country: "India",
    city: "Ahmedabad, Gujarat",
    line1: "Shayona Main Road, Nr. Poojara Telecom",
    line2: "Ghatlodiya, Ahmedabad – 380081",
    line3: "Gujarat, India",
    addressLine: "Shayona Main Road, Nr. Poojara Telecom, Ghatlodiya, Ahmedabad – 380081, Gujarat, India",
    hours: "Mon – Sat, 9:30 AM – 6:30 PM IST (Global Client Coverage)",
  },
  social: {
    linkedin: "https://www.linkedin.com",
    github: "https://github.com",
    x: "https://x.com",
  },
};

export const trustPillars = [
  {
    title: "Technology Expertise",
    description:
      "Multi-disciplinary engineering teams fluent across modern web, mobile, cloud, data, and AI ecosystems.",
    icon: "Cpu",
  },
  {
    title: "Business-Focused Solutions",
    description:
      "Every architectural choice is aligned to measurable operational clarity, reliability, and commercial value.",
    icon: "Target",
  },
  {
    title: "Scalable Development",
    description:
      "Modular codebases, clean APIs, and cloud-native infrastructure engineered to grow seamlessly with demand.",
    icon: "Layers",
  },
  {
    title: "Dedicated Support",
    description:
      "Structured SLAs, proactive monitoring, transparent communication, and long-term post-launch stewardship.",
    icon: "Headphones",
  },
];

export const whyChooseUs = [
  {
    title: "End-to-End IT Solutions",
    description:
      "From discovery, UI/UX prototyping, and full-stack engineering to cloud deployment, cybersecurity, and growth.",
    icon: "Compass",
  },
  {
    title: "Customized Development",
    description:
      "Purpose-built software tailored around your exact business workflows instead of rigid off-the-shelf workarounds.",
    icon: "Sliders",
  },
  {
    title: "Transparent Communication",
    description:
      "Sprint demos, clear milestone tracking, shared repositories, and direct access to senior engineering leads.",
    icon: "MessageSquareCode",
  },
  {
    title: "Modern Technology Stack",
    description:
      "Proven, maintainable frameworks and cloud infrastructure chosen for longevity, performance, and security.",
    icon: "Sparkles",
  },
  {
    title: "Scalable Architecture",
    description:
      "Resilient microservices, optimized relational schemas, and automated CI/CD pipelines built for high availability.",
    icon: "Network",
  },
  {
    title: "Reliable Technical Support",
    description:
      "Ongoing maintenance, security patching, performance audits, and dedicated engineering capacity when you need it.",
    icon: "ShieldCheck",
  },
];

export const technologiesCatalog = [
  { name: "React", category: "Frontend", badge: "UI Library", description: "Component-driven interfaces with predictable state and rich interactivity." },
  { name: "Next.js", category: "Frontend & Full-Stack", badge: "Framework", description: "Server-rendered, edge-ready web applications with strong SEO and speed." },
  { name: "TypeScript", category: "Languages", badge: "Type Safety", description: "End-to-end static typing across frontend, APIs, and database layers." },
  { name: "Node.js", category: "Backend", badge: "Runtime", description: "High-throughput event-driven APIs and real-time backend services." },
  { name: "Python", category: "Backend & AI", badge: "Language", description: "Data pipelines, automation, FastAPI/Django backends, and ML systems." },
  { name: "Java", category: "Enterprise Backend", badge: "Language", description: "Mission-critical enterprise platforms with Spring Boot microservices." },
  { name: "PHP", category: "Web Backend", badge: "Language", description: "Reliable web platforms, CMS integrations, and legacy modernization." },
  { name: "Laravel", category: "Web Framework", badge: "Framework", description: "Rapid, structured backend development with expressive ORM and queues." },
  { name: "Flutter", category: "Mobile", badge: "Cross-Platform", description: "Single-codebase native-compiled Android, iOS, and desktop apps." },
  { name: "React Native", category: "Mobile", badge: "Cross-Platform", description: "Shared JavaScript/TypeScript logic delivering native mobile experiences." },
  { name: "MongoDB", category: "Databases", badge: "NoSQL", description: "Flexible document storage for high-velocity, unstructured workloads." },
  { name: "PostgreSQL", category: "Databases", badge: "Relational", description: "ACID-compliant relational engine for complex queries and transactional integrity." },
  { name: "MySQL", category: "Databases", badge: "Relational", description: "Proven relational storage for web applications and e-commerce platforms." },
  { name: "AWS", category: "Cloud & DevOps", badge: "Cloud", description: "Compute, serverless, RDS, S3, EKS, and enterprise cloud networking." },
  { name: "Microsoft Azure", category: "Cloud & DevOps", badge: "Cloud", description: "Enterprise hybrid cloud, AKS, Entra ID, and managed data services." },
  { name: "Google Cloud", category: "Cloud & DevOps", badge: "Cloud", description: "GKE, Cloud Run, BigQuery, and managed AI/ML infrastructure." },
  { name: "Docker", category: "Cloud & DevOps", badge: "Containers", description: "Deterministic, portable application packaging from local dev to prod." },
  { name: "Kubernetes", category: "Cloud & DevOps", badge: "Orchestration", description: "Automated container scheduling, scaling, and zero-downtime rollouts." },
  { name: "Figma", category: "Design", badge: "UI/UX", description: "Collaborative design systems, interactive prototypes, and component tokens." },
  { name: "Tailwind CSS", category: "Frontend", badge: "Styling", description: "Utility-first design system engineering for consistent, fast UIs." },
];

export const industriesCatalog = [
  {
    slug: "healthcare",
    name: "Healthcare",
    icon: "HeartPulse",
    headline: "Compliant Digital Health & Clinical Workflow Systems",
    summary:
      "Patient portals, telemedicine apps, appointment scheduling, electronic health record integrations, and HIPAA-conscious cloud architectures.",
    solutions: [
      "Telehealth & Patient Portals",
      "Clinic & Diagnostic Management Systems",
      "Secure Medical Data Integration",
      "Role-Based Access & Audit Logging",
    ],
  },
  {
    slug: "education",
    name: "Education",
    icon: "GraduationCap",
    headline: "EdTech Platforms & Campus Management Suites",
    summary:
      "School and university ERP systems, learning management platforms, online examination portals, and student lifecycle automation.",
    solutions: [
      "School & College Management Systems",
      "Interactive LMS & Assessment Portals",
      "Fee Billing & Attendance Automation",
      "University Internship & Training Tracks",
    ],
  },
  {
    slug: "ecommerce",
    name: "E-commerce",
    icon: "ShoppingBag",
    headline: "High-Conversion Storefronts & Omnichannel Operations",
    summary:
      "Custom headless storefronts, Shopify/WooCommerce engineering, multi-gateway checkout, and real-time warehouse inventory sync.",
    solutions: [
      "Custom Headless Commerce (Next.js)",
      "Shopify & WooCommerce Engineering",
      "Payment, Tax & Logistics API Integrations",
      "Order & Inventory Management Platforms",
    ],
  },
  {
    slug: "finance",
    name: "Finance",
    icon: "Landmark",
    headline: "Resilient FinTech Platforms & Reporting Infrastructure",
    summary:
      "Secure accounting and billing software, treasury dashboards, automated reconciliation pipelines, and penetration-tested APIs.",
    solutions: [
      "Billing, Invoicing & Ledger Software",
      "Executive BI & Compliance Dashboards",
      "Secure API Gateways & Encryption",
      "Vulnerability Assessments & Audits",
    ],
  },
  {
    slug: "real-estate",
    name: "Real Estate",
    icon: "Building2",
    headline: "Property Portals, CRM & Tenant Operations",
    summary:
      "Interactive property discovery portals, broker CRMs, automated lead routing, virtual tour integrations, and lease billing tools.",
    solutions: [
      "Property Listing & Map Search Portals",
      "Real Estate CRM & Lead Pipelines",
      "Document & Lease Automation",
      "Analytics & Conversion Attribution",
    ],
  },
  {
    slug: "manufacturing",
    name: "Manufacturing",
    icon: "Factory",
    headline: "ERP, Supply Chain & Plant Floor Automation",
    summary:
      "Custom inventory management, procurement workflows, vendor portals, production tracking dashboards, and legacy system integration.",
    solutions: [
      "Inventory & Warehouse Management",
      "Custom ERP & Procurement Modules",
      "Supplier & Distributor Portals",
      "Operational Reporting & Forecasting",
    ],
  },
  {
    slug: "hospitality",
    name: "Hospitality",
    icon: "ConciergeBell",
    headline: "Booking Engines & Guest Experience Software",
    summary:
      "Direct reservation platforms, mobile guest apps, POS and PMS integrations, and omnichannel digital marketing systems.",
    solutions: [
      "Direct Booking & Reservation Portals",
      "Mobile Guest Concierge Apps",
      "Multi-Property Admin Dashboards",
      "SEO & Performance Marketing",
    ],
  },
  {
    slug: "startups",
    name: "Startups",
    icon: "Rocket",
    headline: "Rapid MVP Engineering & Scalable SaaS Foundations",
    summary:
      "Product strategy, Figma prototyping, full-stack SaaS development, AI feature integration, and investor-ready technical architecture.",
    solutions: [
      "MVP Design & Rapid Engineering",
      "Multi-Tenant SaaS Architecture",
      "AI Copilots & Workflow Automation",
      "Cloud Infrastructure & CI/CD Setup",
    ],
  },
];
