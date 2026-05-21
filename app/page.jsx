"use client";

import { useEffect, useMemo, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowUpRight,
  Mail,
  Play,
  Sparkles,
  Code2,
  Cpu,
  GitBranch,
  Layers,
  Link
} from "lucide-react";

const sections = ["home", "about", "skills", "projects", "contact"];

const projects = [
  {
    title: "Taskflow",
    type: "Full-Stack App",
    description: "A modern full-stack task management application inspired by Kanban-style workflows.",
    accent: "from-blue-500 to-emerald-400",
    href: "https://github.com/abhinavsavarni/TaskFlow-Frontend",
    image: "/Subject1.png"
  },
  {
    title: "MediLens",
    type: "Healthcare AI",
    description: "Computer vision tooling for faster clinical document and image insights.",
    accent: "from-emerald-400 to-cyan-400",
    href: "https://github.com/abhinavsavarni/Medilens",
    image: "/Subject2.png"
  },
  {
    title: "Shopify Ingestion",
    type: "Data Platform",
    description: "A reliable ingestion layer for commerce data and analytics pipelines.",
    accent: "from-blue-400 to-indigo-400",
    href: "https://github.com/abhinavsavarni/Data-Ingestion-and-insights-application",
    image: "/Subject3.png"
  }
];

const skills = [
  "Next.js",
  "React",
  "Tailwind CSS",
  "Framer Motion",
  "Node.js",
  "Python",
  "Machine Learning",
  "PostgreSQL",
  "API Design",
  "Product Thinking"
];

export default function Home() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");
  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 700], [0, 110]);
  const cardY = useTransform(scrollY, [0, 800], [0, -80]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const updateActive = () => {
      const current = sections.reduce((latest, section) => {
        const element = document.getElementById(section);
        if (!element) return latest;
        return window.scrollY + 140 >= element.offsetTop ? section : latest;
      }, "home");

      setActive(current);
    };

    updateActive();
    window.addEventListener("scroll", updateActive, { passive: true });
    return () => window.removeEventListener("scroll", updateActive);
  }, []);

  const year = useMemo(() => new Date().getFullYear(), []);

  return (
    <main className="page-shell min-h-screen">
      <div className="blob blob-one" />
      <div className="blob blob-two" />
      <div className="blob blob-three" />
      <div className="gradient-overlay" />

      <nav
        className={`glass-nav fixed left-0 right-0 top-0 z-[1000] ${scrolled ? "scrolled" : ""}`}
        style={scrolled ? { backdropFilter: "blur(10px)", WebkitBackdropFilter: "blur(10px)" } : undefined}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-8">
          <a href="#home" className="text-sm font-semibold tracking-[0.26em] text-slate-100">
            ABHINAV
          </a>
          <div className="hidden items-center gap-7 md:flex">
            {sections.slice(1).map((section) => (
              <a
                key={section}
                href={`#${section}`}
                className={`nav-link relative text-sm capitalize text-slate-300 transition hover:text-white ${
                  active === section ? "active-link" : ""
                }`}
              >
                {section}
              </a>
            ))}
          </div>
          <a
            href="/Abhinav_resume.pdf"
            download
            className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-100 transition hover:border-blue-400/60 hover:bg-blue-500/10"
          >
            Download Resume
          </a>
        </div>
      </nav>

      <section id="home" className="mx-auto grid min-h-screen max-w-7xl items-center gap-10 px-5 pb-16 pt-28 md:grid-cols-[0.95fr_1.05fr] md:px-8">
        <motion.div style={{ y: heroY }} className="relative z-10">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-300">
            <Sparkles size={16} className="text-blue-400" />
            Building digital systems with clarity and momentum
          </div>
          <h1 className="max-w-3xl text-5xl font-black leading-[0.96] tracking-tight text-slate-50 md:text-7xl">
            Abhinav Savarni
          </h1>
          <div className="mt-6 space-y-2 text-2xl font-semibold text-slate-200 md:text-3xl">
            <p>Full-stack builder.</p>
            <p className="bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent">
              AI-minded product engineer.
            </p>
          </div>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
            I design and ship clean, fast, human-centered web experiences with thoughtful motion,
            strong engineering foundations, and a bias toward products people can actually use.
          </p>
          <div className="mt-9 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full bg-blue-500 px-6 py-3 font-semibold text-white shadow-[0_0_34px_rgba(59,130,246,0.38)] transition hover:-translate-y-0.5 hover:bg-blue-400"
            >
              View Projects <ArrowUpRight size={18} />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/5 px-6 py-3 font-semibold text-slate-100 transition hover:-translate-y-0.5 hover:border-emerald-400/60 hover:bg-emerald-400/10"
            >
              Contact Me <ArrowUpRight size={18} />
            </a>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.7 }}
            className="video-frame mt-12 max-w-xl overflow-hidden rounded-[8px] p-4"
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div>
                <p className="text-sm font-semibold text-slate-100">Intro Video</p>
                <p className="text-xs text-slate-400">Portfolio walkthrough preview</p>
              </div>
              <button aria-label="Play intro video" className="grid size-10 place-items-center rounded-full bg-emerald-400 text-slate-950 shadow-[0_0_24px_rgba(16,185,129,0.45)]">
                <Play size={17} fill="currentColor" />
              </button>
            </div>
            <div className="relative mt-4 aspect-video overflow-hidden rounded-[8px] bg-slate-950">
              <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(59,130,246,0.22),transparent),radial-gradient(circle_at_70%_20%,rgba(16,185,129,0.28),transparent_18rem)]" />
              <div className="absolute bottom-4 left-4 right-4 h-1 rounded-full bg-white/10">
                <div className="h-full w-2/5 rounded-full bg-gradient-to-r from-blue-500 to-emerald-400" />
              </div>
            </div>
          </motion.div>
        </motion.div>

        <motion.div style={{ y: cardY }} className="relative min-h-[620px] md:min-h-[720px]">
          {projects.map((project, index) => (
            <motion.a
              key={project.title}
              href={project.href}
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0, x: 80, rotate: 5 }}
              animate={{ opacity: 1, x: 0, rotate: index === 1 ? -2 : index === 2 ? 2 : 0 }}
              transition={{ delay: 0.14 * index, duration: 0.75, ease: "easeOut" }}
              whileHover={{ y: -12, rotate: 0, scale: 1.02 }}
              className={`project-card group absolute left-0 right-0 mx-auto block max-w-md rounded-[8px] p-6 outline-none transition-[z-index,box-shadow] hover:z-50 focus-visible:z-50 focus-visible:ring-2 focus-visible:ring-blue-400 md:right-auto ${
                index === 0
                  ? "top-6 z-30 md:left-10"
                  : index === 1
                    ? "top-56 z-20 md:left-32"
                    : "top-[27rem] z-10 md:left-0"
              }`}
            >
              <div className={`mb-6 rounded-[8px] bg-gradient-to-br ${project.accent} p-px`}>
                <div className="relative aspect-[16/10] overflow-hidden rounded-[7px] bg-slate-950">
                  <img
                    src={project.image}
                    alt={`${project.title} project preview`}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/55 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 grid size-12 place-items-center rounded-[8px] bg-slate-950/60 text-slate-100 backdrop-blur">
                    {index === 0 ? <Cpu /> : index === 1 ? <Layers /> : <Code2 />}
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-medium text-blue-300">{project.type}</p>
                  <h2 className="mt-1 text-2xl font-bold text-slate-50">{project.title}</h2>
                </div>
                <ArrowUpRight className="text-slate-300" />
              </div>
              <p className="mt-4 leading-7 text-slate-300">{project.description}</p>
            </motion.a>
          ))}
        </motion.div>
      </section>

      <Section id="about" eyebrow="About" title="I build with both product taste and engineering discipline.">
        <p className="max-w-3xl text-lg leading-8 text-slate-300">
          My work sits at the intersection of polished interfaces, reliable systems, and AI-enabled
          workflows. I care about the details that make software feel calm: fast loading, readable
          layouts, clear state, meaningful animation, and code that is easy to extend.
        </p>
      </Section>

      <Section id="skills" eyebrow="Skills" title="A practical toolkit for modern product development.">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {skills.map((skill) => (
            <motion.div
              key={skill}
              whileHover={{ y: -4 }}
              className="rounded-[8px] border border-white/10 bg-white/[0.04] px-4 py-4 text-center font-medium text-slate-100"
            >
              {skill}
            </motion.div>
          ))}
        </div>
      </Section>

      <Section id="projects" eyebrow="Projects" title="Selected work designed to feel sharp, useful, and alive.">
        <div className="grid gap-5 md:grid-cols-3">
          {projects.map((project) => (
            <motion.a
              key={project.title}
              href={project.href}
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55 }}
              whileHover={{ y: -8 }}
              className="project-card group block rounded-[8px] p-6 outline-none transition hover:z-10 focus-visible:ring-2 focus-visible:ring-blue-400"
            >
              <div className={`mb-5 rounded-[8px] bg-gradient-to-br ${project.accent} p-px`}>
                <div className="aspect-[16/10] overflow-hidden rounded-[7px] bg-slate-950">
                  <img
                    src={project.image}
                    alt={`${project.title} project preview`}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
              </div>
              <p className="text-sm text-blue-300">{project.type}</p>
              <h3 className="mt-2 text-2xl font-bold">{project.title}</h3>
              <p className="mt-4 leading-7 text-slate-300">{project.description}</p>
            </motion.a>
          ))}
        </div>
      </Section>

      <Section id="contact" eyebrow="Contact" title="Have an idea worth shipping? Let’s build the clean version.">
        <div className="grid gap-5 md:grid-cols-[1fr_0.8fr]">
          <div className="rounded-[8px] border border-white/10 bg-white/[0.04] p-6">
            <p className="max-w-2xl text-lg leading-8 text-slate-300">
              Reach out for portfolio collaborations, frontend builds, AI product prototypes, or
              engineering-heavy ideas that need a crisp interface.
            </p>
            <a
              href="mailto:abhinavsavarni@gmail.com"
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-emerald-400 px-6 py-3 font-semibold text-slate-950 transition hover:-translate-y-0.5 hover:bg-emerald-300"
            >
              Email Me <Mail size={18} />
            </a>
          </div>
          <div className="grid gap-3">
            <Social href="https://github.com/abhinavsavarni" icon={<GitBranch size={18} />} label="GitHub" />
            <Social
              href="https://www.linkedin.com/in/abhinav-savarni-567326264/"
              icon={<Link size={18} />}
              label="LinkedIn"
            />
            <Social href="https://x.com/abhinavsavarni" icon={<span className="text-base font-black">X</span>} label="X" />
          </div>
        </div>
      </Section>

      <footer className="border-t border-white/10 px-5 py-10 text-center text-sm text-slate-400 md:px-8">
        © {year} Abhinav Savarni. Built with Next.js, Tailwind CSS, Framer Motion, and Lucide.
      </footer>
    </main>
  );
}

function Section({ id, eyebrow, title, children }) {
  return (
    <section id={id} className="section-band px-5 py-24 md:px-8">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65 }}
        >
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.28em] text-blue-300">{eyebrow}</p>
          <h2 className="mb-10 max-w-4xl text-3xl font-black leading-tight text-slate-50 md:text-5xl">{title}</h2>
          {children}
        </motion.div>
      </div>
    </section>
  );
}

function Social({ href, icon, label }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="flex items-center justify-between rounded-[8px] border border-white/10 bg-white/[0.04] px-5 py-4 text-slate-100 transition hover:border-blue-400/60 hover:bg-blue-500/10"
    >
      <span className="flex items-center gap-3">
        {icon}
        {label}
      </span>
      <ArrowUpRight size={18} />
    </a>
  );
}
