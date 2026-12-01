import type { PortfolioData } from "@/types/portfolio.types";
export type { PortfolioData, ProfileData, Project, SkillItem, TimelineMilestone } from "@/types/portfolio.types";

export const PORTFOLIO_DATA: PortfolioData = {
  profile: {
    name: "Humoyun",
    handle: "Vorlun",
    fullName: "Humoyun Ruzimuratov",
    headline: "AI-Powered Fullstack Developer / Software Engineer",
    subheadline:
      "Natijador Fullstack dasturchi (Next.js, NestJS, AI integratsiyalari). Masshtablanuvchi backend API'lar, zamonaviy va responsiv frontend interfeyslar hamda LLM asosidagi avtomatlashtirish tizimlarini yaratishga ixtisoslashgan. Sun'iy intellekt bo'yicha talabalar innovatsion tanlovi g'olibi (1'o'rin).",
    statusBadge: "AI Competition Winner (1st Place) • Available for High-Impact Roles",
    location: "Tashkent, Uzbekistan",
    email: "one.humoyun@gmail.com",
    phone: "+998 77 114 74 07",
    telegram: "https://t.me/vorlun",
    telegramUsername: "@vorlun",
    github: "https://github.com/Vorlun",
    linkedin: "https://linkedin.com/in/humoyun-vorlun",
    bio:
      "Natijador Fullstack dasturchi (Next.js, NestJS, AI integratsiyalari). Masshtablanuvchi backend API'lar, zamonaviy va responsiv frontend interfeyslar hamda LLM asosidagi avtomatlashtirish tizimlarini yaratishga ixtisoslashgan. Sun'iy intellekt bo'yicha talabalar innovatsion tanlovi g'olibi (1'o'rin).",
    cvAtsUrl: "/cv_ats.pdf",
    cvFsUrl: "/cv-fs.pdf",
    stats: [
      { label: "AI Competition", value: "1st Place" },
      { label: "Algorithms Solved", value: "750+" },
      { label: "Production Uptime", value: "99.98%" },
      { label: "Processed Documents", value: "100K+" },
    ],
  },

  projects: [
    {
      id: "hujjatplus",
      title: "Hujjat Plus",
      subtitle: "hujjatplus.uz",
      tagline: "AI-driven Document Automation & Intelligent Workflow Routing Platform",
      category: "AI & Automation",
      liveUrl: "https://hujjatplus.uz",
      githubUrl: "https://github.com/Vorlun/hujjatplus-core",
      role: "Lead Fullstack & AI Systems Architect",
      timeline: "2023 - Present",
      gradient: "from-cyan-500/20 via-blue-500/10 to-indigo-500/20",
      accentColor: "#06B6D4",
      description:
        "Kiruvchi arizalarni avtomatik tasniflaydigan va ularni turli bo'limlarga yo-naltiruvchi AI-hujjat boshqaruv tizimi. Xatolarni ushlash va samaradorlikni oshirish uchun aqlli shablonlar integratsiya qilingan.",
      metrics: [
        { label: "OCR & LLM Accuracy", value: "99.4%", detail: "Dual-engine OCR + LLM contextual error repair" },
        { label: "Processing Latency", value: "<450ms", detail: "Asynchronous Redis BullMQ streaming extraction" },
        { label: "Throughput", value: "100K+", detail: "Enterprise contracts and applications processed" },
        { label: "Turnaround Time", value: "-60%", detail: "Automated routing across enterprise departments" },
      ],
      tags: ["Next.js", "NestJS", "Prisma", "PostgreSQL", "OpenAI API", "Redis", "BullMQ", "FastAPI", "Docker"],
      architecturalDecisions: [
        "Developed an AI-driven document routing system that classifies incoming requests and automates multi-department dispatching.",
        "Integrated intelligent feedback templates and structured error-handling pipelines to streamline internal operations.",
        "Separated CPU-intensive OCR extraction into scalable micro-workers communicating over Redis BullMQ to prevent main event-loop blocking.",
        "Implemented multi-tenant document isolation with encrypted S3-compatible chunk storage and row-level PostgreSQL security.",
      ],
      pipelineSteps: [
        { title: "Document Ingestion", tech: "NestJS / Multer / S3", desc: "Multipart upload with MD5 dedup, virus scan & cryptographic hashing", icon: "Upload" },
        { title: "Preprocessing & OCR", tech: "Tesseract / OpenCV", desc: "Binarization, deskewing, and layout bounding box extraction", icon: "Scan" },
        { title: "AI Entity Extraction", tech: "OpenAI API + JSON Schema", desc: "Contextual classification of parties, monetary sums, deadlines, and clauses", icon: "Cpu" },
        { title: "Relational Persistence", tech: "Prisma & PostgreSQL", desc: "Transactional persistence into normalized schema with full-text search", icon: "Database" },
        { title: "Department Dispatch", tech: "BullMQ / Redis", desc: "Automated routing and instant notification dispatch to target departments", icon: "Send" },
      ],
      codeHighlight: {
        language: "typescript",
        filename: "document-routing.processor.ts",
        snippet: `@Process('route-document')
async handleDocumentRouting(job: Job<{ documentId: string }>) {
  const { documentId } = job.data;
  const doc = await this.prisma.document.findUniqueOrThrow({ where: { id: documentId } });
  
  // Extract text and structural entities
  const structuredData = await this.aiService.classifyAndExtract({
    content: doc.rawText,
    model: 'gpt-4o-mini',
    temperature: 0.1,
  });

  // Automated department assignment & workflow transition
  return await this.prisma.$transaction(async (tx) => {
    await tx.document.update({
      where: { id: documentId },
      data: {
        status: 'ROUTED',
        department: structuredData.targetDepartment,
        metadata: structuredData.fields,
        routedAt: new Date(),
      },
    });
    await this.eventsGateway.emitToDepartment(structuredData.targetDepartment, 'doc:new', { id: documentId });
  });
}`,
      },
    },

    {
      id: "nyver-erp",
      title: "Nyver ERP",
      subtitle: "nyver.uz",
      tagline: "Scalable Multi-Tenant Enterprise Resource Planning for Academic Networks",
      category: "Enterprise Systems",
      liveUrl: "https://nyver.uz",
      githubUrl: "https://github.com/Vorlun/nyver-erp-core",
      role: "Lead Backend & Database Architect",
      timeline: "2023 - 2024",
      gradient: "from-purple-500/20 via-pink-500/10 to-indigo-500/20",
      accentColor: "#A855F7",
      description:
        "O'quv markazlari va ta'lim muassasalari jarayonlarini avtomatlashtirish uchun ishlab chiqilgan keng qamrovli ERP tizimi. Talabalar hisobi, dars jadvallari, to-lovlar va guruhlar nazoratini boshqaradi.",
      metrics: [
        { label: "Active Branches", value: "50+", detail: "Multi-tenant instances across academic centers" },
        { label: "Platform Uptime", value: "99.98%", detail: "Zero downtime during peak billing hours" },
        { label: "Concurrent Users", value: "25K+", detail: "Students, instructors, and franchise admins" },
        { label: "Cross-Tenant Leakage", value: "0", detail: "Enforced at database middleware & JWT claim layers" },
      ],
      tags: ["NestJS", "Prisma", "PostgreSQL", "Vue.js", "Docker", "Redis", "WebSocket", "Tailwind CSS"],
      architecturalDecisions: [
        "Automated student tracking, attendance registers, timetable management, and payment ledger accounting.",
        "Engineered seamless tenant isolation using Prisma Client Extensions with automated tenantId injection on all queries and mutations.",
        "Integrated Redis caching layer for role permissions with bitmask evaluation, reducing auth latency to <1.8ms.",
        "Implemented transactional financial ledger with idempotent invoice generation preventing duplicate charge race-conditions.",
      ],
      pipelineSteps: [
        { title: "Subdomain Routing", tech: "Traefik / Nginx", desc: "Dynamic multi-tenant subdomain resolution with wildcard SSL", icon: "Layers" },
        { title: "RBAC Bitmask Guard", tech: "NestJS / Redis", desc: "O(1) bitmask permission evaluation with JWT claim cache", icon: "Shield" },
        { title: "Tenant Context", tech: "Prisma Extension", desc: "Automated row-level tenantId injection into all queries", icon: "Database" },
        { title: "Idempotent Ledger", tech: "PostgreSQL / ACID", desc: "Double-entry accounting preventing concurrent balance races", icon: "CheckCircle" },
        { title: "Event Dispatch", tech: "BullMQ / Telegram", desc: "Async webhook and bot message delivery for parents & staff", icon: "Zap" },
      ],
      codeHighlight: {
        language: "typescript",
        filename: "tenant-context.extension.ts",
        snippet: `export const createTenantPrisma = (tenantId: string) => {
  return basePrisma.$extends({
    query: {
      $allModels: {
        async $allOperations({ model, operation, args, query }) {
          if (TENANT_SCOPED_MODELS.includes(model)) {
            if (['findUnique', 'findFirst', 'findMany', 'count'].includes(operation)) {
              args.where = { ...args.where, tenantId };
            } else if (['create', 'upsert'].includes(operation)) {
              if (args.data) args.data = { ...args.data, tenantId };
            }
          }
          return query(args);
        },
      },
    },
  });
};`,
      },
    },

    {
      id: "cdsv-security",
      title: "CDSV Security Platform",
      subtitle: "cdsv-ui.vercel.app",
      tagline: "Real-Time File Security, Integrity Validation & Monitoring Interface",
      category: "Web & Security",
      liveUrl: "https://cdsv-ui.vercel.app",
      githubUrl: "https://github.com/Vorlun/cdsv-security-platform",
      role: "Frontend & Security Engineer",
      timeline: "2024",
      gradient: "from-blue-500/20 via-cyan-500/10 to-teal-500/20",
      accentColor: "#3B82F6",
      description:
        "Fayllar xavfsizligi, yuklash validatsiyasi, fayl yaxlitligini tekshirish va shifrlash holatini real vaqtda kuzatuvchi xavfsizlik monitoring interfeysi va boshqaruv paneli.",
      metrics: [
        { label: "File Validation", value: "100%", detail: "Cryptographic hash verification and MIME check" },
        { label: "Inspection Speed", value: "<80ms", detail: "Client-side hash streaming before upload" },
        { label: "Mobile Responsiveness", value: "100%", detail: "Adaptive dashboard with dark cybersecurity theme" },
        { label: "Integrity Tracking", value: "Real-Time", detail: "Live encryption and status state monitors" },
      ],
      tags: ["Next.js", "Tailwind CSS", "Vercel", "Security", "TypeScript", "Cryptography", "REST API"],
      architecturalDecisions: [
        "Built a real-time monitoring interface for tracking file upload validation, integrity checking, and encryption states.",
        "Designed an interactive, mobile-responsive dashboard UI focusing on data privacy, zero-trust file inspection, and security metrics.",
        "Implemented client-side pre-flight cryptographic hashing to detect corrupted or tampered payloads prior to cloud dispatch.",
        "Optimized bundle delivery on Vercel Edge with zero layout shift and instant state synchronizations.",
      ],
      pipelineSteps: [
        { title: "File Stream Ingestion", tech: "Web Crypto API", desc: "Streaming SHA-256 chunk hashing in browser memory", icon: "Upload" },
        { title: "Integrity Verification", tech: "Next.js / Edge", desc: "MIME-type binary signature validation against spoofing", icon: "Shield" },
        { title: "Encryption Monitor", tech: "Tailwind UI", desc: "Visual cryptographic status badges and security levels", icon: "Activity" },
        { title: "Audit Trail", tech: "Vercel Edge Store", desc: "Immutable tamper-evident logging of verification actions", icon: "CheckCircle" },
      ],
      codeHighlight: {
        language: "typescript",
        filename: "file-integrity.validator.ts",
        snippet: `export async function verifyFileIntegrity(file: File): Promise<ValidationResult> {
  const buffer = await file.arrayBuffer();
  const hashBuffer = await crypto.subtle.digest('SHA-256', buffer);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');

  const magicBytes = new Uint8Array(buffer.slice(0, 4));
  const isSignatureValid = validateMimeMagic(magicBytes, file.type);

  return {
    filename: file.name,
    sizeBytes: file.size,
    sha256: hashHex,
    isValid: isSignatureValid,
    timestamp: new Date().toISOString(),
  };
}`,
      },
    },

    {
      id: "movie-app",
      title: "Movie App",
      subtitle: "movie-nine-weld.vercel.app",
      tagline: "Modern Media Exploration Platform with SSR & Instant Discovery",
      category: "Web & Frontend",
      liveUrl: "https://movie-nine-weld.vercel.app",
      githubUrl: "https://github.com/Vorlun/movie-app",
      role: "Frontend Developer",
      timeline: "2024",
      gradient: "from-amber-500/20 via-orange-500/10 to-red-500/20",
      accentColor: "#F59E0B",
      description:
        "Server-side rendering (SSR), tezkor qidiruv va dinamik filtrlarga ega bo'lgan media-platforma web ilovasi.",
      metrics: [
        { label: "Render Strategy", value: "SSR / ISR", detail: "Fast initial HTML hydration with caching" },
        { label: "Search Latency", value: "<120ms", detail: "Debounced real-time REST query engine" },
        { label: "Lighthouse Score", value: "98/100", detail: "Optimized image delivery and responsive layouts" },
        { label: "Catalog Scale", value: "10K+ Titles", detail: "Dynamic genre, year, and rating filtering" },
      ],
      tags: ["Next.js", "REST API", "Tailwind CSS", "SSR", "TypeScript", "Vercel"],
      architecturalDecisions: [
        "Created a responsive media exploration web application featuring dynamic filtering, server-side data fetching, and fast search.",
        "Leveraged Next.js Server Components and Incremental Static Regeneration to achieve sub-second page transitions.",
        "Designed a sleek movie showcase UI with smooth micro-interactions, responsive grids, and detailed media modal views.",
      ],
      pipelineSteps: [
        { title: "Query Input", tech: "Debounced Hook", desc: "300ms debounced input dispatch avoiding API rate limits", icon: "Search" },
        { title: "SSR Data Fetch", tech: "Next.js Fetch Cache", desc: "Cached server-side payload retrieval with revalidation", icon: "Cpu" },
        { title: "Dynamic Filter", tech: "Client State", desc: "Instant client-side multi-tag genre and rating filtration", icon: "Layers" },
        { title: "Responsive Grid", tech: "Tailwind Grid", desc: "Fluid card rendering across all mobile & desktop viewports", icon: "Activity" },
      ],
      codeHighlight: {
        language: "typescript",
        filename: "movie-fetcher.service.ts",
        snippet: `export async function getMoviesByQuery(query: string, page = 1): Promise<MovieResponse> {
  const res = await fetch(\`\${API_BASE_URL}/search/movie?query=\${encodeURIComponent(query)}&page=\${page}\`, {
    headers: { Authorization: \`Bearer \${API_TOKEN}\` },
    next: { revalidate: 3600 },
  });

  if (!res.ok) throw new Error('Failed to retrieve media catalog');
  return res.json();
}`,
      },
    },

    {
      id: "one-restaurant",
      title: "One Restaurant Backend",
      subtitle: "Reservation & Dining API",
      tagline: "Scalable Restaurant Table Reservation, Auth & Mailing Microservice",
      category: "Backend & APIs",
      githubUrl: "https://github.com/Vorlun/one_restaurant",
      role: "Backend Engineer",
      timeline: "2024",
      gradient: "from-rose-500/20 via-pink-500/10 to-red-500/20",
      accentColor: "#F43F5E",
      description:
        "Restoran rezervatsiyasi, avtorizatsiya, validatsiya va mailing xizmatiga ega RESTful backend xizmati.",
      metrics: [
        { label: "API Coverage", value: "100%", detail: "Fully documented with interactive OpenAPI 3.0 Swagger" },
        { label: "Auth Security", value: "JWT + Argon2", detail: "Secure password hashing and token refresh cycles" },
        { label: "Validation", value: "Strict DTO", detail: "Global ValidationPipe with whitelist & transformation" },
        { label: "Email Dispatch", value: "Automated", detail: "Instant confirmation emails on table booking" },
      ],
      tags: ["NestJS", "PostgreSQL", "Swagger", "JWT Auth", "Mailing", "Class-Validator", "TypeScript"],
      architecturalDecisions: [
        "Architected a modular NestJS reservation system with dedicated Auth, Tables, Reservations, and Notification modules.",
        "Integrated transactional reservation booking preventing over-booking and concurrent table reservation collisions.",
        "Automated HTML email confirmation dispatch with asynchronous queueing for guest reservation confirmations.",
      ],
      pipelineSteps: [
        { title: "JWT Auth Guard", tech: "Passport / JWT", desc: "Token extraction, claims validation, and user identity attachment", icon: "Shield" },
        { title: "DTO Validation", tech: "class-validator", desc: "Whitelisted request payload validation with custom error formatters", icon: "CheckCircle" },
        { title: "Table Lock & Reserve", tech: "PostgreSQL Tx", desc: "ACID transaction locking target table during reservation window", icon: "Database" },
        { title: "Mail Notification", tech: "Nodemailer / SMTP", desc: "Async customer confirmation dispatch with reservation ticket QR", icon: "Mail" },
      ],
      codeHighlight: {
        language: "typescript",
        filename: "reservation.service.ts",
        snippet: `@Injectable()
export class ReservationService {
  constructor(private prisma: PrismaService, private mailer: MailerService) {}

  async createReservation(dto: CreateReservationDto, userId: string) {
    return this.prisma.$transaction(async (tx) => {
      const conflict = await tx.reservation.findFirst({
        where: { tableId: dto.tableId, reservedAt: dto.reservedAt, status: 'CONFIRMED' },
      });
      if (conflict) throw new ConflictException('Table is already reserved for this slot');

      const reservation = await tx.reservation.create({
        data: { ...dto, userId, status: 'CONFIRMED' },
        include: { table: true, user: true },
      });

      await this.mailer.sendReservationConfirmation(reservation.user.email, reservation);
      return reservation;
    });
  }
}`,
      },
    },

    {
      id: "one-lans",
      title: "One Lans",
      subtitle: "Freelance Marketplace Backend",
      tagline: "High-Performance Freelance Marketplace & Job Dispatch Engine",
      category: "Backend & APIs",
      githubUrl: "https://github.com/Vorlun/one_lans",
      role: "Backend Engineer",
      timeline: "2024",
      gradient: "from-emerald-500/20 via-teal-500/10 to-cyan-500/20",
      accentColor: "#10B981",
      description:
        "Frilanserlar va buyurtmachilar uchun xavfsiz avtorizatsiya hamda marketplace imkoniyatlarini taqdim etuvchi backend arxitekturasi.",
      metrics: [
        { label: "Role Isolation", value: "Dual Persona", detail: "Freelancer and Client segregated permissions" },
        { label: "Escrow Logic", value: "Transactional", detail: "Milestone-based project funding and payouts" },
        { label: "Query Speed", value: "<15ms", detail: "Indexed category search and candidate ranking" },
        { label: "REST Endpoints", value: "35+ APIs", detail: "Comprehensive jobs, bids, and profile lifecycle" },
      ],
      tags: ["Express.js", "PostgreSQL", "REST API", "Marketplace", "JWT Auth", "Sequelize", "Node.js"],
      architecturalDecisions: [
        "Engineered a scalable marketplace architecture supporting job postings, proposal submissions, and contract tracking.",
        "Implemented robust role-based access control protecting client budgets and freelancer profile milestones.",
        "Designed normalized PostgreSQL relational schemas optimized for high-volume bids and project status queries.",
      ],
      pipelineSteps: [
        { title: "Marketplace Router", tech: "Express.js Router", desc: "Clean RESTful route segmentation for jobs, bids, and escrow", icon: "Layers" },
        { title: "Dual Auth Middleware", tech: "JWT / RBAC", desc: "Verifies whether requester is an employer or freelancer contractor", icon: "Shield" },
        { title: "Relational Queries", tech: "PostgreSQL / ORM", desc: "Optimized relational joins across users, contracts, and reviews", icon: "Database" },
        { title: "Contract Milestone", tech: "ACID Transactions", desc: "Tracks milestone approval, dispute handling, and final payout", icon: "CheckCircle" },
      ],
      codeHighlight: {
        language: "typescript",
        filename: "marketplace.controller.ts",
        snippet: `router.post('/jobs/:jobId/bids', authenticateToken, requireRole('FREELANCER'), async (req, res) => {
  const { jobId } = req.params;
  const { proposedRate, estimatedDays, coverLetter } = req.body;

  const job = await JobModel.findByPk(jobId);
  if (!job || job.status !== 'OPEN') {
    return res.status(400).json({ error: 'Job is no longer accepting bids' });
  }

  const bid = await BidModel.create({
    jobId,
    freelancerId: req.user.id,
    proposedRate,
    estimatedDays,
    coverLetter,
  });

  return res.status(201).json({ success: true, bid });
});`,
      },
    },
  ],

  skills: [
    {
      name: "NestJS & Node.js",
      category: "Backend",
      proficiency: 95,
      experience: "3+ years",
      summary: "Enterprise microservices, Dependency Injection, Guards (RBAC), Interceptors, and WebSocket gateways.",
      terminalSnippet: {
        command: "nest info && inspect-architecture",
        output: [
          "[Nest] v11.0 - Node v22.4.0",
          "Modules: AuthModule, DocumentRouting, TenantContext, ReservationEngine",
          "Guards: RolesGuard (RBAC bitmask), JwtAuthGuard",
          "Pipes: Global ValidationPipe (whitelist: true, transform: true)",
        ],
        metrics: "Sub-45ms p99 across production endpoints",
      },
    },
    {
      name: "PostgreSQL & Prisma ORM",
      category: "Backend",
      proficiency: 94,
      experience: "3+ years",
      summary: "Relational modeling, Prisma 5+ extensions for tenant isolation, connection pooling, and complex migrations.",
      terminalSnippet: {
        command: "npx prisma status && psql -c 'EXPLAIN ANALYZE SELECT...'",
        output: [
          "Prisma Client: Auto-injected tenantId filter via client extension",
          "Database: PostgreSQL 16 (PgBouncer connection pooling)",
          "Execution time: 0.78ms | Planning time: 0.12ms",
          "Migrations: 100% synchronized, zero-downtime verified",
        ],
        metrics: "Zero cross-tenant leaks, sub-1ms query execution",
      },
    },
    {
      name: "React.js & Next.js (App Router)",
      category: "Frontend",
      proficiency: 94,
      experience: "3+ years",
      summary: "Next.js 14/15/16, Server Components (RSC), SSR/ISR, Turbopack, and state-of-the-art responsive UI.",
      terminalSnippet: {
        command: "next build && evaluate-core-web-vitals",
        output: [
          "✓ App Router: Server Components + Streaming SSR",
          "✓ First Load JS: 84 kB minimal bundle footprint",
          "✓ Cumulative Layout Shift (CLS): 0.000 (Green)",
          "✓ Largest Contentful Paint (LCP): 0.8s",
        ],
        metrics: "Lighthouse 98+ across Performance & Best Practices",
      },
    },
    {
      name: "TypeScript & JavaScript (ES6+)",
      category: "Languages",
      proficiency: 96,
      experience: "4+ years",
      summary: "Strict type configurations, generic abstractions, discriminated unions, and robust architectural contracts.",
      terminalSnippet: {
        command: "tsc --noEmit --strict",
        output: [
          "Compiler: TypeScript 5.8+ (Strict Mode)",
          "Target: ESNext with NodeNext module resolution",
          "Type coverage: 100% strict non-any production codebase",
        ],
        metrics: "100% strict type safety end-to-end",
      },
    },
    {
      name: "OpenAI API & LLM Integrations",
      category: "AI & Systems",
      proficiency: 92,
      experience: "2+ years",
      summary: "Document classification, prompt engineering, structured JSON outputs, recruiter bots, and intelligent routing.",
      terminalSnippet: {
        command: "python -m ai_agent.eval --task=resume_parse",
        output: [
          "Model: gpt-4o-mini / OpenAI API",
          "Structured Extraction: 99.4% accuracy on multi-format resumes",
          "Recruiter Screening Time: Reduced by ~40%",
          "Format Validation: 100% deterministic JSON Schema adherence",
        ],
        metrics: "99.4% parsing accuracy with 40% time reduction",
      },
    },
    {
      name: "Python & Machine Learning Basics",
      category: "AI & Systems",
      proficiency: 88,
      experience: "2+ years",
      summary: "Python 3, algorithmic data processing, ML fundamentals, OCR pipelines, and FastAPI integrations.",
      terminalSnippet: {
        command: "python3 -c 'import torch, numpy; print(numpy.__version__)'",
        output: [
          "Python 3.12, NumPy, PyTorch fundamentals",
          "Tesseract OCR & layout token extraction",
          "University AI Competition: 1st Place Winner",
        ],
        metrics: "Presented directly to Minister of Digital Technologies",
      },
    },
    {
      name: "C & C++ Programming",
      category: "Languages",
      proficiency: 90,
      experience: "3+ years",
      summary: "Memory management, pointers, STL, low-level data structures, and competitive programming mastery.",
      terminalSnippet: {
        command: "g++ -O3 -std=c++20 solution.cpp && ./a.out",
        output: [
          "Compiler: GCC 13 (C++20, -O3 optimization)",
          "Algorithmic Problems Solved: 750+ (LeetCode, Codeforces)",
          "Execution: Sub-10ms runtime on complex graph algorithms",
        ],
        metrics: "750+ competitive algorithm challenges solved",
      },
    },
    {
      name: "Vue.js 3 & Vite",
      category: "Frontend",
      proficiency: 88,
      experience: "2+ years",
      summary: "Composition API, reactive state management, Pinia, Vite build tooling, and modular component design.",
      terminalSnippet: {
        command: "vite build --mode production",
        output: [
          "Framework: Vue 3 Composition API + TypeScript",
          "Build Tool: Vite 5 (Lightning-fast HMR)",
          "Artifact size: 68 KB gzipped",
        ],
        metrics: "Sub-200ms build times and instant hot reload",
      },
    },
    {
      name: "Tailwind CSS & Modern UI",
      category: "Frontend",
      proficiency: 95,
      experience: "3+ years",
      summary: "Tailwind CSS v3 & v4, responsive design, dark mode, design tokens, micro-interactions, and glassmorphism.",
      terminalSnippet: {
        command: "npx tailwindcss -o ./dist/output.css --minify",
        output: [
          "Tailwind CSS with custom design system",
          "Responsive breakpoints: mobile-first, tablet, desktop, ultra-wide",
          "Theme: Bespoke cyber-dark palette with vibrant accents",
        ],
        metrics: "Zero runtime overhead, pure utility optimization",
      },
    },
    {
      name: "MongoDB & Mongoose / MySQL",
      category: "Backend",
      proficiency: 88,
      experience: "2+ years",
      summary: "NoSQL document stores, aggregation pipelines, Mongoose schemas, MySQL relational modeling, and TypeORM/Sequelize.",
      terminalSnippet: {
        command: "mongosh --eval 'db.serverStatus().connections'",
        output: [
          "Databases: MongoDB 7, MySQL 8, PostgreSQL 16",
          "ORMs: Prisma, Mongoose, Sequelize, TypeORM",
          "Aggregation: Multi-stage pipeline for candidate search",
        ],
        metrics: "Polyglot persistence supporting relational & NoSQL schemas",
      },
    },
    {
      name: "Docker & Linux (Ubuntu)",
      category: "DevOps & Tools",
      proficiency: 90,
      experience: "3+ years",
      summary: "Multi-stage Dockerfiles, Docker Compose services, Linux server configuration, Bash scripting, and Nginx.",
      terminalSnippet: {
        command: "docker compose ps && uname -a",
        output: [
          "OS: Linux Ubuntu 24.04 LTS (x86_64)",
          "Containers: api, postgres, redis, rabbitmq (Healthy)",
          "Image Size: 82MB minimal multi-stage node:alpine build",
        ],
        metrics: "100% containerized production reproducibility",
      },
    },
    {
      name: "Git, GitHub, CI/CD & Message Brokers",
      category: "DevOps & Tools",
      proficiency: 92,
      experience: "3+ years",
      summary: "Git version control, GitHub Actions CI/CD basics, RabbitMQ, Swagger/OpenAPI, Postman, and AWS basics.",
      terminalSnippet: {
        command: "git status && rabbitmqctl status",
        output: [
          "Version Control: Git & GitHub workflows",
          "Message Broker: RabbitMQ topic exchanges & BullMQ queues",
          "API Specs: OpenAPI 3.0 Swagger live documentation",
        ],
        metrics: "Standardized CI/CD pipelines & full API documentation",
      },
    },
  ],

  timeline: [
    {
      id: "exp-social-media",
      year: "June 2026",
      period: "Iyun 2026",
      role: "Fullstack Intern",
      organization: "Social Media Group",
      location: "Tashkent, Uzbekistan",
      type: "career",
      description:
        "Nomzodlarni avtomatlashtirilgan saralash va rezyumelarni tahlil qilish (parsing) uchun Node.js va OpenAI API asosida AI-Telegram recruiter bot ishlab chiqdi.",
      highlights: [
        "Engineered an AI-powered Telegram recruiter bot with Node.js and OpenAI API for automated candidate screening and resume parsing.",
        "Optimized recruitment workflows, reducing candidate response and initial qualification times by ~40%.",
        "Collaborated with core engineers to build scalable backend services and RESTful endpoints in a production environment.",
      ],
      technologies: ["Node.js", "OpenAI API", "Telegram Bot API", "TypeScript", "RESTful APIs", "Docker"],
    },

    {
      id: "exp-techhub",
      year: "July 2025",
      period: "Iyul 2025",
      role: "Backend Intern",
      organization: "TechHub",
      location: "Tashkent, Uzbekistan",
      type: "career",
      description:
        "NestJS yordamida admin panel, ovozli buyruqlar/ovozli kiritish (voice input) va xavfsiz avtorizatsiya uchun Role-Based Access Control (RBAC) himoya qatlamlarini (guards) joriy etdi.",
      highlights: [
        "Implemented admin panel features, voice input handling, and Role-Based Access Control (RBAC) guards using NestJS for secure authorization.",
        "Designed and integrated clean RESTful APIs, participating in agile sprint planning and database schema design reviews.",
        "Optimized relational database queries and endpoint response times for internal operations.",
      ],
      technologies: ["NestJS", "TypeScript", "PostgreSQL", "RBAC", "Voice Input", "REST APIs", "Agile"],
    },

    {
      id: "award-innovation",
      year: "2025",
      period: "Yutuq / Award",
      role: "1-o'rin sohibi (1st Place Winner)",
      organization: "TATU Universitet Kubogi — Sun'iy Intellekt bo'yicha 1-o'rin (TUIT AI Cup)",
      location: "Tashkent, Uzbekistan",
      type: "award",
      description:
        "TATU (Toshkent Axborot Texnologiyalari Universiteti) ichida o'tkazilgan Sun'iy Intellekt bo'yicha Universitet kubogida 1-o'rin sohibi. Ishlab chiqilgan AI tizimi va innovatsion algoritmlar yuqori baholangan.",
      highlights: [
        "Won 1st Place in TUIT University AI Cup (TATU Universitet Kubogi 1-o'rin g'olibi).",
        "Engineered and demonstrated applied artificial intelligence architectures and intelligent software systems.",
        "Awarded 1st place recognition for excellence in applied machine learning and practical AI automation.",
      ],
      technologies: ["Artificial Intelligence", "LLM Integration", "OpenAI API", "Python", "Fullstack Architecture"],
    },

    {
      id: "edu-tatu",
      year: "2023 – 2027",
      period: "Bakalavr",
      role: "B.S. in Artificial Intelligence & Computer Science",
      organization: "Toshkent Axborot Texnologiyalari Universiteti (TATU / TUIT)",
      location: "Tashkent, Uzbekistan",
      type: "education",
      description:
        "Kompyuter fanlari asoslari, murakkab algoritmlar, sun'iy intellekt tizimlari va mashinali o'rganish arxitekturalari bo'yicha akademik ta'lim.",
      highlights: [
        "In-depth focus on Computer Science fundamentals, algorithm design, and computational complexity.",
        "Engineering neural network architectures, machine learning models, and intelligent data systems.",
        "Active contributor to university competitive programming and algorithmic hackathons.",
      ],
      technologies: ["Artificial Intelligence", "Computer Science", "Algorithms & Data Structures", "Python", "C/C++", "Machine Learning"],
    },

    {
      id: "edu-najot-fullstack",
      year: "2025 – 2026",
      period: "Tamomlangan",
      role: "Bootcamp FullStack (Node.js & React.js)",
      organization: "Najot Ta'lim",
      location: "Tashkent, Uzbekistan",
      type: "education",
      description:
        "Zamonaviy veb-ilovalarni Node.js va React.js yordamida to'liq tsiklda (fullstack) ishlab chiqish, RESTful API'lar, autentifikatsiya va deployment jarayonlari.",
      highlights: [
        "Building scalable web applications using Node.js, Express, NestJS, and React.js.",
        "Deep dive into PostgreSQL, Prisma ORM, MongoDB, authentication (JWT, RBAC), and Docker containerization.",
        "Developing production-grade capstone projects following enterprise clean architecture patterns.",
      ],
      technologies: ["Node.js", "React.js", "NestJS", "TypeScript", "PostgreSQL", "Prisma", "Docker"],
    },

    {
      id: "edu-najot-foundation",
      year: "2024 – 2025",
      period: "Tamomlangan",
      role: "Bootcamp Foundation (Python, C/C++, Algoritmlar)",
      organization: "Najot Ta'lim",
      location: "Tashkent, Uzbekistan",
      type: "education",
      description:
        "Dasturlash asoslari, C/C++ va Python tillari, murakkab ma'lumotlar tuzilmalari va algoritmik muammolarni yechish texnikalari.",
      highlights: [
        "Learned Python and C programming fundamentals, memory management, and pointers.",
        "Deep mastery of algorithm design, computational complexity (Big-O), and data structures.",
        "Developed strong problem-solving discipline through intensive coding practice.",
      ],
      technologies: ["Python", "C", "C++", "Algorithms", "Data Structures", "Problem Solving"],
    },

    {
      id: "cp-algorithms",
      year: "2021 – Present",
      period: "Ongoing",
      role: "Competitive Programmer & Algorithmist",
      organization: "LeetCode, Codeforces, Regional Olympiads",
      location: "Global / Tashkent",
      type: "competitive",
      description:
        "750+ algoritmik masalalar, Dynamic Programming, Graf nazariyasi, Ma-lumotlar tuzilmalari va vaqt bo'yicha optimallashtirish.",
      highlights: [
        "Over 750 algorithmic challenges solved across LeetCode, Codeforces, and algorithmic archives.",
        "Deep expertise in Dynamic Programming, Graph Theory, String Hashing, and Trees.",
        "Continuous problem solving and computational efficiency optimization.",
      ],
      technologies: ["C++", "STL", "Graph Theory", "Dynamic Programming", "Algorithms"],
    },
  ],
};
