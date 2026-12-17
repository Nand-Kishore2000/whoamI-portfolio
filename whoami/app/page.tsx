"use client";
import { useEffect, useState } from "react";
import { motion } from "motion/react";
import {
  BriefcaseBusiness,
  Code2,
  Home,
  Layers3,
  Mail,
  UserRound,
} from "lucide-react";
import { FaGithub, FaLinkedin, FaXTwitter } from "react-icons/fa6";

const projects = [
  {
    category: "RECOMMENDATION SYSTEM · CYBORG TECH",
    title: "Sports Reels Recommendation System",
    description:
      "Built recommendation, event-handling and authentication microservices for a sports reels app. A LightGBM ranking model delivers personalized feeds in under 300 ms, while Azure Service Bus processes 50–100K video-impression events.",
    stack: "NestJS · Python · LightGBM · Azure Service Bus · Azure Redis Cache",
    image:
      "/sportsPNG.png",
    highlights: ["Personalized feeds under 300 ms", "50–100K impression events processed"],
  },
  {
    category: "AI SAAS · CYBORG TECH",
    title: "Multi-Tenant AI Customer Support SaaS",
    description:
      "Built a multi-tenant AI support platform from scratch, including assistant onboarding, website integration, document ingestion and automatic knowledge-base creation. Implemented a RAG pipeline using OpenAI Embeddings and semantic chunking.",
    stack: "React.js · Node.js · PostgreSQL · pgvector · OpenAI Embeddings · AWS",
    image: "/tenant.png",
    highlights: ["Owned frontend, backend, database and deployment", "Improved API performance by 30–40%"],
  },
  {
    category: "E-COMMERCE · INDEPENDENT PROJECT",
    title: "Wooden Specialist E-Commerce Platform",
    description:
      "Built and deployed a full-stack e-commerce platform for browsing products and sending inquiries. Developed an admin dashboard with authentication, role-based access, image uploads, and product, category and order management.",
    stack: "React.js · Node.js · Express.js · MongoDB · Tailwind CSS",
    image:
      "/wooden.png",
    highlights: [],
  },
];

const experience = [
  {
    company: "Cyborg Tech Pvt Ltd",
    period: "NOV 2024 – PRESENT",
    role: "Software Developer",
    details:
      "Owned backend services for a sports reels recommendation product, building NestJS and Python microservices, a LightGBM ranking engine, and an Azure Service Bus event pipeline. Also built a multi-tenant AI customer support SaaS from scratch and improved API performance by 30–40%.",
  },
  {
    company: "ISOL Systems Pvt Ltd",
    period: "JUL 2024 – OCT 2024",
    role: "Software Developer",
    details:
      "Shipped full-stack features across enterprise applications using React.js, Next.js, Node.js and PostgreSQL. Built a hybrid RSA + AES encryption workflow over REST APIs and reusable Angular UI components.",
  },
  {
    company: "Purezza Technology",
    period: "JAN 2024 – JUL 2024",
    role: "Frontend Developer Intern",
    details:
      "Built reusable, mobile-first React components with Tailwind CSS and Redux Toolkit across 4+ client projects. Worked with senior developers on code reviews, bug fixes and feature delivery.",
  },
  {
    company: "Freelance / Self-employed",
    period: "JUN 2023 – DEC 2024",
    role: "Freelance Web Developer",
    details:
      "Built and launched responsive websites for 3+ clients in e-commerce and hospitality, handling requirements, development and deployment using React.js, Tailwind CSS, Node.js, PHP, HTML, CSS and JavaScript.",
  },
];

const skills = [
  ["LANGUAGES", "JavaScript (ES6+) · TypeScript · Python"],
  ["FRONTEND", "React.js · Next.js · Tailwind CSS · HTML · CSS · Redux Toolkit · Zustand"],
  ["BACKEND", "Node.js · NestJS · Express.js · REST APIs · WebSockets · Microservices · Event-Driven Architecture"],
  ["DATABASES", "PostgreSQL · MongoDB · Redis · pgvector"],
  ["AI / ML", "RAG · OpenAI Embeddings · Semantic Chunking · LightGBM · Recommendation Systems"],
  ["CLOUD & TOOLS", "Azure Service Bus · Entra ID · Azure Redis Cache · APIM · Blob Storage · AWS Lambda · S3 · IAM · CloudWatch · EC2 (Basic) · Docker (Basic) · Git · GitHub Actions"],
];

const dockItems = [
  { id: "hero", label: "Home", icon: Home },
  { id: "about", label: "About", icon: UserRound },
  { id: "projects", label: "Projects", icon: Layers3 },
  { id: "experience", label: "Experience", icon: BriefcaseBusiness },
  { id: "skills", label: "Skills", icon: Code2 },
  { id: "contact", label: "Contact", icon: Mail },
];

function SystemArchitecture() {
  return (
    <svg
      viewBox="0 0 320 320"
      className="h-52 w-52 text-dark-outline-variant md:h-72 md:w-72"
      fill="none"
      aria-hidden="true"
    >
      <circle
        cx="160"
        cy="160"
        r="132"
        stroke="currentColor"
        strokeWidth="0.75"
        strokeOpacity="0.35"
      />
      <circle
        cx="160"
        cy="160"
        r="88"
        stroke="currentColor"
        strokeWidth="0.75"
        strokeOpacity="0.55"
      />
      <circle
        cx="160"
        cy="160"
        r="44"
        stroke="currentColor"
        strokeWidth="0.75"
        strokeOpacity="0.7"
      />
      <line
        x1="28"
        y1="160"
        x2="292"
        y2="160"
        stroke="currentColor"
        strokeWidth="0.75"
        strokeOpacity="0.3"
      />
      <line
        x1="160"
        y1="28"
        x2="160"
        y2="292"
        stroke="currentColor"
        strokeWidth="0.75"
        strokeOpacity="0.3"
      />
      <path
        d="M68 96 C115 110 130 145 160 160 C195 178 220 198 252 224"
        stroke="#2997FF"
        strokeWidth="1.25"
        strokeOpacity="0.85"
        className="animate-signal"
      />
      <path
        d="M248 92 C210 120 188 140 160 160 C132 180 108 206 72 228"
        stroke="#E7E5E8"
        strokeWidth="1"
        strokeOpacity="0.35"
        className="animate-signal"
      />
      <circle
        cx="160"
        cy="160"
        r="5"
        fill="#2997FF"
        className="animate-node-pulse"
      />
      <circle cx="68" cy="96" r="3.5" fill="#E7E5E8" fillOpacity="0.8" />
      <circle
        cx="252"
        cy="224"
        r="3.5"
        fill="#2997FF"
        className="animate-node-pulse-delayed"
      />
      <circle cx="248" cy="92" r="3.5" fill="#E7E5E8" fillOpacity="0.65" />
      <circle cx="72" cy="228" r="3.5" fill="#E7E5E8" fillOpacity="0.65" />
      <circle cx="160" cy="72" r="3" fill="#2997FF" fillOpacity="0.75" />
      <circle cx="160" cy="248" r="3" fill="#E7E5E8" fillOpacity="0.5" />
    </svg>
  );
}

function Divider() {
  return (
    <div className="mx-auto w-full max-w-6xl px-6 md:px-12">
      <div className="h-px w-full bg-dark-outline-variant/40" />
    </div>
  );
}

export default function HomePage() {
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const sections = dockItems
      .map(({ id }) => document.getElementById(id))
      .filter((section): section is HTMLElement => Boolean(section));

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setActiveSection(visible.target.id);
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0.1, 0.25, 0.5] }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen w-full bg-dark-surface text-dark-on-surface">
      {/* <div className="absolute top-0 ">NandKishore//</div> */}
      <main>
        <section
          id="hero"
          className="relative isolate mx-auto flex min-h-[82svh] w-full max-w-6xl items-center overflow-hidden px-6 py-10 md:min-h-[88svh] md:px-12 md:py-28"
          >
            
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
            <motion.div
              className="absolute -right-24 top-8 h-72 w-72 rounded-full bg-electric-blue/15 blur-[100px] md:h-[28rem] md:w-[28rem]"
              animate={{ x: [0, -35, 0], y: [0, 30, 0], scale: [1, 1.12, 1] }}
              transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
              className="absolute -bottom-28 left-0 h-64 w-64 rounded-full bg-cyan-400/10 blur-[100px] md:h-96 md:w-96"
              animate={{ x: [0, 45, 0], y: [0, -25, 0] }}
              transition={{ duration: 19, repeat: Infinity, ease: "easeInOut" }}
            />
            <div className="absolute inset-0 opacity-[0.12] [background-image:linear-gradient(rgba(150,170,190,0.18)_1px,transparent_1px),linear-gradient(90deg,rgba(150,170,190,0.18)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_78%)]" />
            <motion.div
              className="absolute right-[18%] top-[22%] h-1.5 w-1.5 rounded-full bg-electric-blue shadow-[0_0_18px_5px_rgba(41,151,255,0.45)]"
              animate={{ opacity: [0.25, 1, 0.25], scale: [0.8, 1.35, 0.8] }}
              transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut" }}
            />
          </div>

          <div className="grid w-full grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-6">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.2, 0, 0, 1] }}
              className="relative z-10 flex flex-col items-start gap-6 lg:col-span-8"
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-dark-outline-variant/50 bg-dark-surface/50 px-3 py-1.5 backdrop-blur-md">
                <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.75)]" />
                <span className="font-label text-[11px] uppercase tracking-[0.18em] text-dark-on-surface-variant">Open to relocate · Jaipur, India</span>
              </div>

              <div className="flex flex-col gap-3">
                <p className="font-label text-sm tracking-wide text-dark-on-surface-variant md:text-base">Hey, I&apos;m</p>
                <h1 className="text-balance font-display text-[clamp(3.2rem,8vw,6.8rem)] font-bold leading-[0.98] tracking-[-0.065em]">
                  Nand Kishore<span className="text-electric-blue">.</span>
                  <span className="mt-2 block text-[0.52em] font-medium leading-tight tracking-[-0.035em] text-dark-on-surface-variant">Software Engineer</span>
                </h1>
              </div>

              <p className="max-w-2xl text-pretty font-body text-base leading-7 text-dark-on-surface-variant md:text-lg md:leading-8">
                I build end-to-end products, scalable backend systems and AI-powered applications. 3+ years of experience taking ideas from requirements to production across AWS and Azure.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <a href="https://drive.google.com/file/d/19WNS70MdUp_hFIIG1g9pbYsd9CrhDiqW/view?usp=sharing" target="_blank" rel="noopener noreferrer" className="rounded-full bg-dark-on-surface px-6 py-3 text-sm font-semibold text-dark-surface transition-transform hover:-translate-y-0.5 hover:shadow-[0_8px_30px_rgba(255,255,255,0.12)]">Resume</a>
                <a href="#contact" className="rounded-full border border-dark-outline-variant/70 px-6 py-3 text-sm font-medium text-dark-on-surface transition-colors hover:border-electric-blue hover:text-electric-blue">Let&apos;s talk <span aria-hidden="true">↗</span></a>
              </div>

              <div className="mt-5 flex flex-wrap gap-x-8 gap-y-3 border-t border-dark-outline-variant/40 pt-5 text-xs text-dark-on-surface-variant md:text-sm">
                <span><strong className="mr-2 text-dark-on-surface">3+</strong> years building products</span>
                <span><strong className="mr-2 text-dark-on-surface">AWS · Azure</strong> cloud experience</span>
                <span><strong className="mr-2 text-dark-on-surface">AI · Backend</strong> engineering focus</span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.92, rotate: -4 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 1, delay: 0.15, ease: [0.2, 0, 0, 1] }}
              className="relative flex items-center justify-center py-2 lg:col-span-4 lg:justify-end"
            >
              <div className="absolute h-64 w-64 rounded-full border border-electric-blue/10 [box-shadow:0_0_100px_rgba(41,151,255,0.08)] md:h-80 md:w-80" />
              <SystemArchitecture />
            </motion.div>
          </div>
        </section>

        <Divider />

        <section
          id="about"
          className="mx-auto w-full max-w-6xl px-6 py-16 md:px-12 md:py-32"
        >
          <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-start md:gap-12">
            <div className="flex flex-col gap-2 md:col-span-5 md:gap-4">
              <span className="font-label text-[13px] uppercase tracking-widest text-electric-blue">
                ABOUT
              </span>
              <h2 className="text-balance font-headline text-[26px] font-semibold leading-8 md:text-[36px] md:leading-[44px]">
                Architecture that stays out of the user&apos;s way.
              </h2>
            </div>
            <div className="flex flex-col gap-8 md:col-span-7">
              <p className="text-pretty font-body text-base leading-[26px] text-dark-on-surface-variant md:text-lg md:leading-7">
                I design and ship end-to-end software—combining distributed backend
                services, retrieval-augmented AI pipelines, and disciplined frontend
                interfaces. Every layer is built for clarity under load, from
                database indexing to the final pixel.
              </p>
              <div className="grid grid-cols-1 gap-4 border-t border-dark-outline-variant/40 pt-4 sm:grid-cols-2 md:pt-6 md:gap-6">
                <div className="flex flex-col gap-1">
                  <span className="font-label text-xs uppercase tracking-widest text-dark-on-surface-variant">
                    EXPERIENCE
                  </span>
                  <span className="tabular-nums font-body text-base text-dark-on-surface">
                    3+ years shipping products end to end
                  </span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="font-label text-xs uppercase tracking-widest text-dark-on-surface-variant">
                    TECHNICAL FOCUS
                  </span>
                  <span className="font-body text-base text-dark-on-surface">
                    Multi-tenant SaaS · Recommendation Systems · RAG
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <Divider />

        <section
          id="projects"
          className="mx-auto w-full max-w-6xl px-6 py-16 md:px-12 md:py-32"
        >
          <div className="mb-12 flex flex-col gap-1 md:mb-16 md:gap-2">
            <span className="font-label text-[13px] uppercase tracking-widest text-electric-blue">
              SELECTED WORK
            </span>
            <h2 className="text-balance font-display text-[30px] font-semibold leading-9 md:text-[56px] md:leading-[62px]">
              Featured Systems
            </h2>
          </div>

          <div className="flex flex-col gap-12 md:gap-24">
            {projects.map((project, index) => (
              <motion.article
                key={project.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.55, ease: [0.2, 0, 0, 1] }}
                className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-12"
              >
                <div className={`${index === 1 ? "lg:order-2" : ""} flex flex-col gap-4 lg:col-span-5`}>
                  <span className="font-label text-xs uppercase tracking-widest text-electric-blue">
                    {project.category}
                  </span>
                  <h3 className="text-balance font-headline text-[28px] font-semibold leading-[34px] text-dark-on-surface">
                    {project.title}
                  </h3>
                  <p className="text-pretty font-body text-base leading-[26px] text-dark-on-surface-variant">
                    {project.description}
                  </p>
                  <p className="font-label text-xs leading-5 text-dark-on-surface-variant">
                    {project.stack}
                  </p>
                  {project.highlights && (
                    <ul className="mt-1 flex flex-wrap gap-x-5 gap-y-2 text-xs text-dark-on-surface-variant">
                      {project.highlights.map((highlight) => (
                        <li key={highlight} className="flex items-center gap-2">
                          <span className="h-1 w-1 rounded-full bg-electric-blue" />
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
                <div className={`${index === 1 ? "lg:order-1" : ""} lg:col-span-7`}>
                  {project.image ? (
                    <div className="group overflow-hidden rounded-lg bg-dark-surface-container-low">
                      <img
                        src={project.image}
                        alt={`${project.title} editorial preview`}
                        className="aspect-video w-full object-cover transition-transform duration-350 ease-out group-hover:scale-[1.02]"
                      />
                    </div>
                  ) : (
                    <div
                      className="aspect-video overflow-hidden rounded-lg border border-dark-outline-variant/40 bg-dark-surface-container-low p-5 md:p-8"
                      role="img"
                      aria-label="Multi-tenant AI customer support workspace preview"
                    >
                      <div className="flex h-full gap-3 md:gap-5">
                        <div className="w-[18%] border-r border-dark-outline-variant/40 pr-3 md:pr-5">
                          <div className="mb-5 h-2 w-8 rounded-full bg-electric-blue/80" />
                          {[0, 1, 2, 3].map((item) => (
                            <div
                              key={item}
                              className="mb-3 h-1.5 w-full rounded-full bg-dark-on-surface-variant/25"
                            />
                          ))}
                        </div>
                        <div className="flex-1">
                          <div className="mb-5 h-2 w-28 rounded-full bg-dark-on-surface/70" />
                          <div className="mb-3 h-16 rounded-md border border-dark-outline-variant/30 bg-dark-surface-container md:h-24" />
                          <div className="ml-auto h-12 w-3/4 rounded-md bg-electric-blue/10 md:h-16" />
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        <Divider />

        <section
          id="experience"
          className="mx-auto w-full max-w-6xl px-6 py-16 md:px-12 md:py-32"
        >
          <div className="mb-8 flex flex-col gap-1 md:mb-16 md:gap-2">
            <span className="font-label text-[13px] uppercase tracking-widest text-electric-blue">
              EXPERIENCE
            </span>
            <h2 className="text-balance font-display text-[30px] font-semibold leading-9 md:text-[56px] md:leading-[62px]">
              Career Timeline
            </h2>
          </div>
          <ul className="border-y border-dark-outline-variant/50 divide-y divide-dark-outline-variant/50">
            {experience.map((item) => (
              <li
                key={item.company}
                className="grid grid-cols-1 gap-4 py-6 md:grid-cols-12 md:items-baseline md:gap-12 md:py-12"
              >
                <div className="flex flex-col gap-1 md:col-span-4">
                  <span className="font-title text-[22px] leading-[30px] text-dark-on-surface">
                    {item.company}
                  </span>
                  <span className="font-label text-xs text-dark-on-surface-variant tabular-nums">
                    {item.period}
                  </span>
                </div>
                <div className="flex flex-col gap-2 md:col-span-8">
                  <span className="font-title text-lg text-dark-on-surface md:text-[22px]">
                    {item.role}
                  </span>
                  <p className="text-pretty font-body text-base leading-[26px] text-dark-on-surface-variant">
                    {item.details}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <Divider />

        <section
          id="skills"
          className="mx-auto w-full max-w-6xl px-6 py-16 md:px-12 md:py-32"
        >
          <div className="mb-8 flex flex-col gap-1 md:mb-16 md:gap-2">
            <span className="font-label text-[13px] uppercase tracking-widest text-electric-blue">
              CAPABILITIES
            </span>
            <h2 className="text-balance font-display text-[30px] font-semibold leading-9 md:text-[56px] md:leading-[62px]">
              Technical Stack
            </h2>
          </div>
          <ul className="border-y border-dark-outline-variant/50 divide-y divide-dark-outline-variant/50">
            {skills.map(([label, value]) => (
              <li key={label} className="flex flex-col gap-1 py-4 md:flex-row md:items-baseline md:gap-12 md:py-6">
                <span className="w-64 shrink-0 font-label text-xs uppercase tracking-widest text-dark-on-surface-variant">
                  {label}
                </span>
                <span className="font-body text-base leading-[26px] text-dark-on-surface md:text-lg md:leading-7">
                  {value}
                </span>
              </li>
            ))}
          </ul>
        </section>

        <Divider />

        <section
          id="contact"
          className="mx-auto w-full max-w-6xl px-6 pt-16 pb-36 md:px-12 md:pt-32 md:pb-40"
        >
          <div className="flex flex-col gap-8 md:gap-12">
            <h2 className="max-w-4xl text-balance font-display text-[32px] font-bold leading-9 tracking-[-1px] md:text-[72px] md:leading-[76px] md:tracking-[-2px]">
              LET&apos;S BUILD SOMETHING MEANINGFUL.
            </h2>
            <nav aria-label="Contact channels">
            <ul className="flex flex-wrap items-center gap-8 md:gap-12">
            {[
              {
                // label: "Email",
                href: "mailto:nandkishorechhimpa.dev@gmail.com",
                icon: Mail,
              },
              {
                // label: "GitHub",
                href: "https://github.com/Nand-Kishore2000",
                icon: FaGithub,
              },
              {
                // label: "LinkedIn",
                href: "http://linkedin.com/in/nandkishore-chhimpa-2a57a329a",
                icon: FaLinkedin,
              },
              {
                // label: "X",
                href: "https://x.com/Nandkishore2000",
                icon: FaXTwitter,
              },
            ].map(({  href, icon: Icon }) => (
              <li key={href}>
                <a
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                  aria-label={href}
                  className="inline-flex items-center gap-3 font-body text-lg text-dark-on-surface transition-colors hover:text-electric-blue"
                >
                  <Icon size={21} strokeWidth={1.7} />
                  
                </a>
              </li>
            ))}
            </ul>
            </nav>

          </div>
        </section>
      </main>

      <nav
        aria-label="Primary section navigation"
        className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2"
      >
        <div className="apple-liquid-glass flex items-center gap-1 rounded-full border border-dark-outline-variant/50 px-2 py-1">
          {dockItems.map(({ id, label, icon: Icon }) => {
            const active = activeSection === id;
            return (
              <div key={id} className="group relative flex flex-col items-center">
                <div
                  role="tooltip"
                  className="pointer-events-none absolute -top-11 whitespace-nowrap rounded-full border border-dark-outline-variant/60 bg-dark-surface-container-highest px-4 py-1 text-dark-on-surface opacity-0 translate-y-1 transition-all duration-280 group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100"
                >
                  <span className="font-label text-xs">{label}</span>
                </div>
                <a
                  href={`#${id}`}
                  aria-label={label}
                  className={`dock-link relative inline-flex h-10 w-10 items-center justify-center rounded-full transition-all duration-280 active:scale-90 hover:scale-125 md:h-11 md:w-11 ${
                    active
                      ? "text-electric-blue"
                      : "text-dark-on-surface-variant hover:text-dark-on-surface"
                  }`}
                >
                  <Icon className="h-5 w-5" strokeWidth={1.75} />
                  <span
                    className={`absolute bottom-1 h-1 w-1 rounded-full bg-electric-blue ${
                      active ? "block" : "hidden"
                    }`}
                  />
                </a>
              </div>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
