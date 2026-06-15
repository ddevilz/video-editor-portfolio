import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowUpRight, Play, X, ChevronLeft, ChevronRight, Menu } from "lucide-react";

/* MARKER-MAKE-KIT-INVOKED */

const PROJECTS = [
  {
    id: 1,
    title: "Google — Brand Refresh",
    tags: ["Brand Film", "Motion"],
    year: "2024",
    img: "https://images.unsplash.com/photo-1622547748225-3fc4abd2cca0?w=900&h=600&fit=crop&auto=format",
    tall: false,
  },
  {
    id: 2,
    title: "Frontify — Product Launch",
    tags: ["Explainer", "2D Animation"],
    year: "2024",
    img: "https://images.unsplash.com/photo-1618005198919-d3d4b5a92ead?w=900&h=1100&fit=crop&auto=format",
    tall: true,
  },
  {
    id: 3,
    title: "BBC Studios — Promo Reel",
    tags: ["Broadcast", "VFX"],
    year: "2023",
    img: "https://images.unsplash.com/photo-1617791160505-6f00504e3519?w=900&h=600&fit=crop&auto=format",
    tall: false,
  },
  {
    id: 4,
    title: "Fresco — App Onboarding",
    tags: ["UI Animation", "UX"],
    year: "2023",
    img: "https://images.unsplash.com/photo-1671869203911-cdaab14b9811?w=900&h=1100&fit=crop&auto=format",
    tall: true,
  },
  {
    id: 5,
    title: "UKTV — Ident Series",
    tags: ["Broadcast", "Motion"],
    year: "2023",
    img: "https://images.unsplash.com/photo-1618172193763-c511deb635ca?w=900&h=600&fit=crop&auto=format",
    tall: false,
  },
  {
    id: 6,
    title: "Clarity — SaaS Product Film",
    tags: ["Product", "2D Animation"],
    year: "2024",
    img: "https://images.unsplash.com/photo-1672080070762-764c74ee1227?w=900&h=600&fit=crop&auto=format",
    tall: false,
  },
];

const TESTIMONIALS = [
  {
    id: 1,
    quote: "The team at CinematicCo are genuinely exceptional. They understood our brand inside-out and delivered animation that elevated every touchpoint.",
    name: "Sarah Chen",
    role: "Head of Brand, Frontify",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop&auto=format",
  },
  {
    id: 2,
    quote: "World-class motion design that made our product launch unforgettable. We saw a 40% increase in demo requests the week the film went live.",
    name: "Marcus Wells",
    role: "VP Marketing, Fresco",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&auto=format",
  },
  {
    id: 3,
    quote: "CinematicCo helped us think bigger. The final explainer was 3× more engaging than anything we'd made internally. An absolute joy to work with.",
    name: "Priya Sharma",
    role: "Creative Director, UKTV",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop&auto=format",
  },
];

const SERVICES = [
  { num: "01", title: "Brand Films", desc: "Cinematic narratives that define who you are and why it matters." },
  { num: "02", title: "Explainer Videos", desc: "Complex ideas made human — from script to final render." },
  { num: "03", title: "UI & Product Animation", desc: "Bringing digital products to life with purpose-driven motion." },
  { num: "04", title: "Broadcast & Idents", desc: "Identities that hold up at any scale, on any screen." },
  { num: "05", title: "Social & Campaign", desc: "Short-form content engineered for attention and action." },
];

function Nav({ onShowreel }: { onShowreel: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: scrolled ? "color-mix(in srgb, var(--background) 92%, transparent)" : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        borderBottom: scrolled ? "1px solid var(--border)" : "none",
      }}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between" style={{ height: 64 }}>
        <a href="#" className="flex items-center gap-1.5">
          <div
            className="flex items-center justify-center rounded-full"
            style={{ width: 30, height: 30, background: "var(--foreground)" }}
          >
            <div style={{ width: 10, height: 10, background: "var(--accent)", borderRadius: "50%" }} />
          </div>
          <span style={{ fontSize: 15, fontWeight: 700, letterSpacing: "-0.01em", color: "var(--foreground)" }}>
            CinematicCo
          </span>
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
          {["Projects", "Studio", "Services", "Blog"].map((item) => (
            <a
              key={item}
              href="#"
              className="transition-opacity hover:opacity-60"
              style={{ fontSize: 14, fontWeight: 500, color: "var(--foreground)" }}
            >
              {item}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={onShowreel}
            className="hidden md:flex items-center gap-1.5 rounded-full px-4 py-2 transition-all hover:opacity-80"
            style={{ background: "var(--accent)", color: "var(--accent-foreground)", fontSize: 13, fontWeight: 600 }}
          >
            <Play size={12} fill="currentColor" />
            Watch Showreel
          </button>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="flex items-center justify-center rounded-full md:hidden"
            style={{ width: 36, height: 36, background: "var(--secondary)" }}
          >
            <Menu size={16} />
          </button>
          <a
            href="#contact"
            className="hidden md:flex items-center gap-1 rounded-full px-4 py-2 transition-all hover:opacity-80"
            style={{ background: "var(--foreground)", color: "var(--primary-foreground)", fontSize: 13, fontWeight: 600 }}
          >
            Start a Project
            <ArrowUpRight size={13} />
          </a>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="md:hidden px-6 pb-4 flex flex-col gap-4"
            style={{ background: "var(--background)", borderTop: "1px solid var(--border)" }}
          >
            {["Projects", "Studio", "Services", "Blog"].map((item) => (
              <a key={item} href="#" style={{ fontSize: 15, fontWeight: 500 }} onClick={() => setMenuOpen(false)}>
                {item}
              </a>
            ))}
            <button
              onClick={() => { onShowreel(); setMenuOpen(false); }}
              className="flex items-center gap-1.5 rounded-full px-4 py-2 w-fit"
              style={{ background: "var(--accent)", color: "var(--accent-foreground)", fontSize: 13, fontWeight: 600 }}
            >
              <Play size={12} fill="currentColor" /> Watch Showreel
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

function ShowreelModal({ onClose }: { onClose: () => void }) {
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] flex items-center justify-center p-4"
        style={{ background: "rgba(0,0,0,0.9)" }}
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.95, opacity: 0 }}
          className="relative w-full max-w-4xl"
          style={{ aspectRatio: "16/9" }}
          onClick={(e) => e.stopPropagation()}
        >
          <img
            src="https://images.unsplash.com/photo-1652952424461-fa9f593165a2?w=1280&h=720&fit=crop&auto=format"
            alt="Showreel"
            className="w-full h-full object-cover rounded-lg"
          />
          <div className="absolute inset-0 flex items-center justify-center rounded-lg" style={{ background: "rgba(0,0,0,0.3)" }}>
            <div
              className="flex items-center justify-center rounded-full"
              style={{ width: 72, height: 72, background: "rgba(255,255,255,0.15)", backdropFilter: "blur(8px)" }}
            >
              <Play size={28} fill="white" color="white" />
            </div>
          </div>
          <button
            onClick={onClose}
            className="absolute top-3 right-3 flex items-center justify-center rounded-full transition-opacity hover:opacity-80"
            style={{ width: 36, height: 36, background: "rgba(255,255,255,0.15)", backdropFilter: "blur(8px)", color: "#fff" }}
          >
            <X size={16} />
          </button>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

function Hero({ onShowreel }: { onShowreel: () => void }) {
  return (
    <section
      className="min-h-screen flex flex-col justify-end pb-16 pt-32 px-6"
      style={{ background: "var(--background)" }}
    >
      <div className="max-w-7xl mx-auto w-full">
        <div className="flex flex-col gap-8">
          {/* Badge */}
          <div className="flex items-center gap-2">
            <div style={{ width: 8, height: 8, borderRadius: "50%", background: "var(--accent)" }} />
            <span style={{ fontSize: 13, fontWeight: 500, color: "var(--muted-foreground)", letterSpacing: "0.04em" }}>
              Motion Design Studio — Est. 2017
            </span>
          </div>

          {/* Headline */}
          <h1
            style={{
              fontSize: "clamp(52px, 9vw, 120px)",
              fontWeight: 700,
              lineHeight: 0.95,
              letterSpacing: "-0.04em",
              color: "var(--foreground)",
              maxWidth: "14ch",
            }}
          >
            Motion that
            <br />
            <span style={{ fontStyle: "italic", fontWeight: 300 }}>moves</span>
            {" "}
            people.
          </h1>

          {/* Sub row */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <p
              style={{
                fontSize: "clamp(16px, 2vw, 20px)",
                color: "var(--muted-foreground)",
                maxWidth: "42ch",
                lineHeight: 1.5,
                fontWeight: 400,
              }}
            >
              We craft cinematic brand films, explainers, and product animations for companies who believe great motion design changes minds.
            </p>

            <div className="flex items-center gap-3 flex-shrink-0">
              <button
                onClick={onShowreel}
                className="flex items-center gap-2 rounded-full px-6 py-3 transition-all hover:scale-[1.02]"
                style={{ background: "var(--foreground)", color: "var(--primary-foreground)", fontSize: 14, fontWeight: 600 }}
              >
                <Play size={14} fill="currentColor" />
                Watch Showreel
              </button>
              <a
                href="#projects"
                className="flex items-center gap-1 rounded-full px-6 py-3 transition-all border hover:bg-secondary"
                style={{ fontSize: 14, fontWeight: 600, borderColor: "var(--border)" }}
              >
                See Projects
                <ArrowUpRight size={14} />
              </a>
            </div>
          </div>

          {/* Stats strip */}
          <div
            className="flex flex-wrap gap-px mt-4 rounded-2xl overflow-hidden border"
            style={{ borderColor: "var(--border)" }}
          >
            {[
              { val: "200+", label: "Projects Delivered" },
              { val: "40+", label: "Brand Partners" },
              { val: "7 yr", label: "In the Field" },
              { val: "12", label: "Creatives On Team" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="flex-1 flex flex-col gap-1 px-6 py-4 min-w-[120px]"
                style={{ background: "var(--secondary)" }}
              >
                <span style={{ fontSize: "clamp(22px, 3vw, 32px)", fontWeight: 700, letterSpacing: "-0.03em", lineHeight: 1 }}>
                  {stat.val}
                </span>
                <span style={{ fontSize: 12, color: "var(--muted-foreground)", fontWeight: 500 }}>{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Projects() {
  const [hovered, setHovered] = useState<number | null>(null);
  const [filter, setFilter] = useState("All");
  const filters = ["All", "Brand Film", "Explainer", "Broadcast", "UI Animation"];

  const filtered = filter === "All"
    ? PROJECTS
    : PROJECTS.filter((p) => p.tags.some((t) => t.includes(filter.split(" ")[0])));

  return (
    <section id="projects" className="py-24 px-6" style={{ background: "var(--background)" }}>
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <h2 style={{ fontSize: "clamp(32px, 5vw, 56px)", fontWeight: 700, letterSpacing: "-0.03em", lineHeight: 1.05 }}>
            Selected Work
          </h2>
          <div className="flex flex-wrap gap-2">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className="rounded-full px-4 py-1.5 transition-all"
                style={{
                  fontSize: 13,
                  fontWeight: 500,
                  background: filter === f ? "var(--foreground)" : "var(--secondary)",
                  color: filter === f ? "var(--primary-foreground)" : "var(--muted-foreground)",
                }}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((project, i) => (
            <motion.div
              key={project.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: i * 0.06 }}
              className="relative rounded-2xl overflow-hidden cursor-pointer group"
              style={{ aspectRatio: project.tall ? "3/4" : "4/3", background: "var(--muted)" }}
              onMouseEnter={() => setHovered(project.id)}
              onMouseLeave={() => setHovered(null)}
            >
              <img
                src={project.img}
                alt={project.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div
                className="absolute inset-0 transition-opacity duration-300"
                style={{
                  background: "linear-gradient(to top, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0) 50%)",
                  opacity: hovered === project.id ? 1 : 0.6,
                }}
              />
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <div className="flex flex-wrap gap-1.5 mb-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full px-2.5 py-0.5"
                      style={{ fontSize: 11, fontWeight: 600, background: "rgba(255,255,255,0.15)", color: "#fff", backdropFilter: "blur(4px)" }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex items-end justify-between">
                  <p style={{ fontSize: "clamp(14px, 1.5vw, 17px)", fontWeight: 600, color: "#fff", lineHeight: 1.2 }}>
                    {project.title}
                  </p>
                  <div
                    className="flex items-center justify-center rounded-full transition-all duration-300 flex-shrink-0 ml-2"
                    style={{
                      width: 36,
                      height: 36,
                      background: hovered === project.id ? "var(--accent)" : "rgba(255,255,255,0.2)",
                      transform: hovered === project.id ? "scale(1)" : "scale(0.8)",
                    }}
                  >
                    <ArrowUpRight size={16} color={hovered === project.id ? "#0f0f0f" : "#fff"} />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <a
            href="#"
            className="flex items-center gap-2 rounded-full px-8 py-3 border transition-all hover:bg-secondary"
            style={{ fontSize: 14, fontWeight: 600, borderColor: "var(--border)" }}
          >
            View All Projects
            <ArrowUpRight size={14} />
          </a>
        </div>
      </div>
    </section>
  );
}

function Services() {
  const [open, setOpen] = useState<string | null>(null);
  return (
    <section className="py-24 px-6 border-t" style={{ background: "var(--secondary)", borderColor: "var(--border)" }}>
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <div className="lg:sticky lg:top-24">
            <p style={{ fontSize: 12, fontWeight: 600, letterSpacing: "0.1em", color: "var(--muted-foreground)", marginBottom: 16 }}>
              WHAT WE DO
            </p>
            <h2 style={{ fontSize: "clamp(32px, 5vw, 52px)", fontWeight: 700, letterSpacing: "-0.03em", lineHeight: 1.05, marginBottom: 20 }}>
              Motion-first,<br />
              <span style={{ fontStyle: "italic", fontWeight: 300 }}>always.</span>
            </h2>
            <p style={{ fontSize: 16, color: "var(--muted-foreground)", lineHeight: 1.6, maxWidth: "38ch" }}>
              From strategy to final delivery — we handle the full creative journey so your brand shows up with clarity and momentum.
            </p>
            <div
              className="mt-8 rounded-2xl overflow-hidden"
              style={{ aspectRatio: "4/3" }}
            >
              <img
                src="https://images.unsplash.com/photo-1515253564590-b7ec416b06be?w=800&h=600&fit=crop&auto=format"
                alt="Studio at work"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="flex flex-col divide-y" style={{ borderColor: "var(--border)" }}>
            {SERVICES.map((svc) => (
              <div
                key={svc.num}
                className="py-6 cursor-pointer group"
                onClick={() => setOpen(open === svc.num ? null : svc.num)}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <span style={{ fontSize: 12, fontWeight: 600, color: "var(--muted-foreground)", letterSpacing: "0.06em" }}>{svc.num}</span>
                    <h3 style={{ fontSize: "clamp(18px, 2.5vw, 26px)", fontWeight: 700, letterSpacing: "-0.02em" }}>{svc.title}</h3>
                  </div>
                  <div
                    className="flex items-center justify-center rounded-full border transition-all duration-300 flex-shrink-0"
                    style={{
                      width: 36,
                      height: 36,
                      borderColor: "var(--border)",
                      transform: open === svc.num ? "rotate(45deg)" : "rotate(0deg)",
                    }}
                  >
                    <ArrowUpRight size={14} />
                  </div>
                </div>
                <AnimatePresence>
                  {open === svc.num && (
                    <motion.p
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      style={{ overflow: "hidden", fontSize: 15, color: "var(--muted-foreground)", lineHeight: 1.6, paddingLeft: 40, marginTop: 8 }}
                    >
                      {svc.desc}
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Showreel({ onPlay }: { onPlay: () => void }) {
  return (
    <section className="py-16 px-6" style={{ background: "var(--background)" }}>
      <div className="max-w-7xl mx-auto">
        <div
          className="relative rounded-3xl overflow-hidden cursor-pointer group"
          style={{ aspectRatio: "16/7" }}
          onClick={onPlay}
        >
          <img
            src="https://images.unsplash.com/photo-1652952424461-fa9f593165a2?w=1600&h=700&fit=crop&auto=format"
            alt="Showreel"
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
          />
          <div
            className="absolute inset-0 flex flex-col items-center justify-center gap-4"
            style={{ background: "rgba(0,0,0,0.35)" }}
          >
            <motion.div
              whileHover={{ scale: 1.08 }}
              className="flex items-center justify-center rounded-full"
              style={{ width: 80, height: 80, background: "rgba(255,255,255,0.15)", backdropFilter: "blur(12px)", border: "1px solid rgba(255,255,255,0.25)" }}
            >
              <Play size={30} fill="white" color="white" />
            </motion.div>
            <p style={{ fontSize: 13, color: "rgba(255,255,255,0.7)", fontWeight: 500, letterSpacing: "0.06em" }}>
              WATCH SHOWREEL 2024
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  const [idx, setIdx] = useState(0);

  return (
    <section className="py-24 px-6 border-t" style={{ background: "var(--background)", borderColor: "var(--border)" }}>
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p style={{ fontSize: 12, fontWeight: 600, letterSpacing: "0.1em", color: "var(--muted-foreground)", marginBottom: 12 }}>
              CLIENT LOVE
            </p>
            <h2 style={{ fontSize: "clamp(28px, 4vw, 48px)", fontWeight: 700, letterSpacing: "-0.03em", lineHeight: 1.05 }}>
              What our clients say
            </h2>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setIdx((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)}
              className="flex items-center justify-center rounded-full border transition-all hover:bg-secondary"
              style={{ width: 44, height: 44, borderColor: "var(--border)" }}
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={() => setIdx((i) => (i + 1) % TESTIMONIALS.length)}
              className="flex items-center justify-center rounded-full border transition-all hover:bg-secondary"
              style={{ width: 44, height: 44, borderColor: "var(--border)" }}
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={idx}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            transition={{ duration: 0.3 }}
            className="rounded-3xl p-8 md:p-12"
            style={{ background: "var(--secondary)" }}
          >
            <p
              style={{
                fontSize: "clamp(18px, 3vw, 28px)",
                fontWeight: 400,
                lineHeight: 1.4,
                letterSpacing: "-0.01em",
                color: "var(--foreground)",
                marginBottom: 32,
                fontStyle: "italic",
              }}
            >
              "{TESTIMONIALS[idx].quote}"
            </p>
            <div className="flex items-center gap-3">
              <img
                src={TESTIMONIALS[idx].avatar}
                alt={TESTIMONIALS[idx].name}
                className="rounded-full object-cover"
                style={{ width: 44, height: 44 }}
              />
              <div>
                <p style={{ fontSize: 14, fontWeight: 700 }}>{TESTIMONIALS[idx].name}</p>
                <p style={{ fontSize: 13, color: "var(--muted-foreground)" }}>{TESTIMONIALS[idx].role}</p>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Dot indicators */}
        <div className="flex gap-2 mt-6 justify-center">
          {TESTIMONIALS.map((_, i) => (
            <button
              key={i}
              onClick={() => setIdx(i)}
              className="rounded-full transition-all"
              style={{
                width: idx === i ? 24 : 8,
                height: 8,
                background: idx === i ? "var(--foreground)" : "var(--muted)",
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function Clients() {
  const clients = ["Google", "BBC Studios", "UKTV", "Frontify", "Fresco", "Deliveroo", "Sky", "Spotify"];
  return (
    <section className="py-14 px-6 border-t border-b overflow-hidden" style={{ borderColor: "var(--border)", background: "var(--secondary)" }}>
      <div className="max-w-7xl mx-auto">
        <p style={{ fontSize: 11, fontWeight: 600, letterSpacing: "0.12em", color: "var(--muted-foreground)", textAlign: "center", marginBottom: 24 }}>
          TRUSTED BY
        </p>
        <div className="flex flex-wrap justify-center gap-x-10 gap-y-4">
          {clients.map((c) => (
            <span
              key={c}
              style={{ fontSize: "clamp(18px, 2.5vw, 26px)", fontWeight: 700, color: "var(--muted-foreground)", opacity: 0.45, letterSpacing: "-0.02em" }}
            >
              {c}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="py-24 px-6" style={{ background: "#0f0f0f" }}>
      <div className="max-w-7xl mx-auto flex flex-col items-center text-center gap-8">
        <p style={{ fontSize: 12, fontWeight: 600, letterSpacing: "0.1em", color: "rgba(245,244,240,0.5)" }}>
          LET'S WORK TOGETHER
        </p>
        <h2
          style={{
            fontSize: "clamp(40px, 8vw, 100px)",
            fontWeight: 700,
            letterSpacing: "-0.04em",
            lineHeight: 0.95,
            color: "#f5f4f0",
          }}
        >
          Got a project<br />
          <span style={{ fontStyle: "italic", fontWeight: 300 }}>in mind?</span>
        </h2>
        <p style={{ fontSize: 16, color: "rgba(245,244,240,0.55)", maxWidth: "40ch", lineHeight: 1.6 }}>
          Tell us what you're building. We'll tell you how to make it move.
        </p>
        <a
          href="mailto:hello@cinematicco.com"
          className="flex items-center gap-2 rounded-full px-8 py-4 transition-all hover:scale-[1.02]"
          style={{ background: "var(--accent)", color: "var(--accent-foreground)", fontSize: 16, fontWeight: 700 }}
        >
          Start a Project
          <ArrowUpRight size={18} />
        </a>
        <p style={{ fontSize: 14, color: "rgba(245,244,240,0.35)" }}>
          hello@cinematicco.com · London & Remote
        </p>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="px-6 py-10 border-t" style={{ background: "#0f0f0f", borderColor: "rgba(245,244,240,0.08)" }}>
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex items-center gap-2">
          <div className="flex items-center justify-center rounded-full" style={{ width: 28, height: 28, background: "var(--accent)" }}>
            <div style={{ width: 8, height: 8, background: "var(--foreground)", borderRadius: "50%" }} />
          </div>
          <span style={{ fontSize: 14, fontWeight: 700, color: "#f5f4f0" }}>CinematicCo</span>
        </div>

        <div className="flex flex-wrap gap-6">
          {["Projects", "Studio", "Services", "Blog", "Contact"].map((link) => (
            <a
              key={link}
              href="#"
              className="transition-opacity hover:opacity-60"
              style={{ fontSize: 13, color: "rgba(245,244,240,0.5)", fontWeight: 500 }}
            >
              {link}
            </a>
          ))}
        </div>

        <p style={{ fontSize: 12, color: "rgba(245,244,240,0.25)" }}>
          © 2024 CinematicCo. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default function App() {
  const [showreel, setShowreel] = useState(false);

  return (
    <div style={{ background: "var(--background)", minHeight: "100dvh" }}>
      <Nav onShowreel={() => setShowreel(true)} />
      {showreel && <ShowreelModal onClose={() => setShowreel(false)} />}
      <Hero onShowreel={() => setShowreel(true)} />
      <Clients />
      <Projects />
      <Showreel onPlay={() => setShowreel(true)} />
      <Services />
      <Testimonials />
      <Contact />
      <Footer />
    </div>
  );
}
