"use client";
import Image from "next/image";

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

const projects = [
  {
    category: "AI / ML RECOMMENDATION",
    title: "Sports Reels Recommendation System",
    description:
      "Low-latency ranking pipeline for vertical sports highlights, combining two-tower candidate retrieval with LightGBM re-ranking over real-time watch-time signals.",
    stack: "LightGBM · Python · Redis · Next.js · PostgreSQL",
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrBpqRq7KLWJk_UZMuowJJouVp9ld89QJVQVGJxQIcWx-g_1PwbHXk49g8nvXGCHQ6GFXC-klDCPgjQdwe3cib46AsMNGAT5Mb40rwSO-mAOSYZCH27mrkF7D6hfxjYVU-xBDybdmmV2JxBA2PUXRdTlEhy63c1mYjU7ZsHuzDppauK4pYdMu-oxqFU8jI7nxiVjekuCndikF3p5t0Hv27zjh4z5thlKwRHe3N7_9tEIUz9FY5qmyi1uhWUlrMJ",
  },
  {
    category: "MULTI-TENANT SAAS",
    title: "Multi-Tenant AI Customer Support SaaS",
    description:
      "Isolated tenant knowledge bases powered by hybrid semantic search and streaming LLM responses, engineered with strict row-level security and usage metering.",
    stack: "NestJS · TypeScript · pgvector · OpenAI Embeddings · React.js",
  },
  {
    category: "COMMERCE ARCHITECTURE",
    title: "Wooden Specialist E-Commerce Platform",
    description:
      "Bespoke storefront and custom dimension configurator for handcrafted timber furniture, featuring sub-second edge caching and automated fulfillment workflows.",
    stack: "Next.js · Node.js · PostgreSQL · Stripe · Docker",
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrBrgaB9YMmocadwa-zWd8gZPcMWmSDnBhCYi0XAXWcGf9wl37p-Vo7spHGAzqG10Dh3w_xKfcNOgBxx5VGEOF8SKCtoHDDFF4bs_oK_KM935VoDWN_D-L9hZ9lmwpTXS2buxaZk_y5EeeqqiBOzeHWsNrzUppNQB2cLTnxAqb2qVgXzxW_3v8lmGYCy3w998nKRXMMjS3XV1tpleENhAuMA7PEX_6rJPTLJLgmDtA5FIIOdhvngc3YkZrQTwnzq2i_zEw",
  },
];

const experience = [
  {
    company: "Vanguard AI Labs",
    period: "2024 – PRESENT",
    role: "Senior Full Stack Engineer",
    details:
      "Led architecture for a multi-tenant RAG support platform serving 1.4M+ monthly queries at p95 latency under 420ms. Built real-time LightGBM ranking pipelines and unified TypeScript microservices across Azure Kubernetes.",
  },
  {
    company: "Kinetix Commerce",
    period: "2022 – 2024",
    role: "Full Stack Engineer",
    details:
      "Engineered a custom headless e-commerce platform in Next.js and NestJS, cutting checkout latency by 38%. Designed Redis-backed inventory locking and automated CI/CD deployment pipelines on AWS.",
  },
  {
    company: "Northstar Digital",
    period: "2021 – 2022",
    role: "Software Engineer",
    details:
      "Delivered 0-to-1 React and Node.js web applications for early-stage fintech and media clients.",
  },
];

const skills = [
  ["FRONTEND", "React.js · Next.js · TypeScript · JavaScript"],
  ["BACKEND", "Node.js · NestJS · Express.js · Microservices"],
  ["DATABASES", "PostgreSQL · MongoDB · Redis"],
  ["AI / ML", "RAG · OpenAI Embeddings · pgvector · LightGBM"],
  ["CLOUD & INFRASTRUCTURE", "Azure · AWS · Docker · CI/CD"],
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
      <main>
        <section
          id="hero"
          className="mx-auto w-full max-w-6xl px-6 pt-16 pb-16 md:px-12 md:pt-32 md:pb-32"
        >
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.2, 0, 0, 1] }}
              className="flex flex-col gap-6 lg:col-span-8"
            >
              <span className="font-label text-xs uppercase tracking-widest text-dark-on-surface-variant">
                FULL STACK &amp; AI SYSTEMS · 4+ YRS
              </span>
              <h1 className="text-balance font-display text-[32px] font-bold leading-[36px] tracking-[-1px] md:text-[72px] md:leading-[76px] md:tracking-[-2px]">
                ENGINEERING IDEAS
                <br className="hidden md:block" /> INTO REAL PRODUCTS.
              </h1>
              <p className="max-w-2xl text-balance font-body text-base leading-[26px] text-dark-on-surface-variant md:text-lg md:leading-7">
                Full Stack Engineer building scalable systems, intelligent
                applications and products from 0 to 1.
              </p>
            </motion.div>
            <div className="flex items-center justify-center py-2 lg:col-span-4 lg:justify-end">
              <SystemArchitecture />
            </div>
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
                    4+ years shipping 0-to-1 products
                  </span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="font-label text-xs uppercase tracking-widest text-dark-on-surface-variant">
                    TECHNICAL FOCUS
                  </span>
                  <span className="font-body text-base text-dark-on-surface">
                    Multi-tenant SaaS · RAG · TypeScript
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
                  <p className="font-label text-xs leading-4 text-dark-on-surface-variant">
                    {project.stack}
                  </p>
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
              <li className="flex flex-col gap-1 py-4 md:flex-row md:items-baseline md:gap-12 md:py-6">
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
                  ["Email", "mailto:hello@engineer.dev"],
                  ["GitHub", "https://github.com"],
                  ["LinkedIn", "https://linkedin.com"],
                ].map(([label, href]) => (
                  <li key={label}>
                    <a
                      href={href}
                      target={href.startsWith("http") ? "_blank" : undefined}
                      rel={
                        href.startsWith("http")
                          ? "noopener noreferrer"
                          : undefined
                      }
                      className="font-body text-[22px] leading-[30px] text-dark-on-surface underline decoration-dark-outline-variant underline-offset-8 transition-colors hover:text-electric-blue hover:decoration-electric-blue"
                    >
                      {label}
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
