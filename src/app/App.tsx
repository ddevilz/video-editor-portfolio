import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowUpRight, Play, X, ChevronLeft, ChevronRight, Menu, Linkedin, Mail, Trophy } from "lucide-react";

/* MARKER-MAKE-KIT-INVOKED */

/* -------------------------------------------------------------------------
   PROFILE — edit these in one place
   ------------------------------------------------------------------------- */
const PROFILE = {
  name: "Niraj Patel",
  role: "Video Editor & Motion Designer",
  tagline: "Ads, brand films & motion that move people.",
  intro:
    "I craft cinematic ads, brand films, and motion pieces for brands and agencies — from concept to final grade.",
  email: "hello@nirajpatel.com", // TODO: confirm Niraj's contact email
  linkedin: "https://www.linkedin.com/in/niraj-patel-mm",
  youtube: "https://www.youtube.com/@nirajpatel2138",
};

/* -------------------------------------------------------------------------
   WORK — real YouTube videos, grouped by category.
   Categories are Niraj's; category assignments are a FIRST-DRAFT best guess
   (client to correct). Thumbnails + embeds are derived from the video id.
   ------------------------------------------------------------------------- */
const CATEGORIES = [
  "Films",
  "Motion Graphics",
  "Social Content & Campaigns",
  "AI Visuals & Videos",
  "Color Grading",
] as const;

type Category = (typeof CATEGORIES)[number];

interface Work {
  id: string; // youtube id
  title: string;
  brand: string;
  category: Category;
  awards?: string[];
  short?: boolean;
}

const WORK: Work[] = [
  // Films
  { id: "iBsrWzOlzlo", title: "Bingo! — Raghu", brand: "Bingo (ITC)", category: "Films", awards: ["ICMA 2025 · Gold", "Campaign Digital Crest 2025"] },
  { id: "09iBfQVbTuI", title: "Bingo! — Maeun Maeun", brand: "Bingo (ITC)", category: "Films", awards: ["ICMA 2025 · Gold"] },
  { id: "wEqQR94pqMM", title: "MuscleBlaze — Tejas", brand: "MuscleBlaze", category: "Films" },
  { id: "uXdZJLg4L84", title: "MuscleBlaze — Sonam", brand: "MuscleBlaze", category: "Films" },
  { id: "f6ARC9V9ppw", title: "Waaree Solar — Film 1", brand: "Waaree", category: "Films" },
  { id: "GYGGZK2lDRs", title: "Waaree Solar — Film 2", brand: "Waaree", category: "Films" },
  { id: "9b8NShSeO2I", title: "EbixCash — Film 1", brand: "EbixCash", category: "Films" },
  { id: "afmZ6aD4FgY", title: "EbixCash — Film 2", brand: "EbixCash", category: "Films" },
  { id: "J93XBRV3NSE", title: "EbixCash — Film 3", brand: "EbixCash", category: "Films" },
  { id: "3a9qCwrclLI", title: "Greenply — LSG Film", brand: "Greenply", category: "Films" },

  // Social Content & Campaigns
  { id: "9xJ-AdPsa2E", title: "Bingo! — Thrifting Film", brand: "Bingo (ITC)", category: "Social Content & Campaigns" },
  { id: "CJz2Q3i_-OE", title: "Bingo! — Fake Friends", brand: "Bingo (ITC)", category: "Social Content & Campaigns" },
  { id: "Km1W36DSDJo", title: "Bingo! — Himalayan", brand: "Bingo (ITC)", category: "Social Content & Campaigns", short: true },
  { id: "LWm6yqXy1A0", title: "Yippee! — Talk Like No One's Watching (Teaser)", brand: "Yippee (ITC)", category: "Social Content & Campaigns" },
  { id: "2Zo05e7z5gU", title: "Bureau — Casino", brand: "Bureau", category: "Social Content & Campaigns" },
  { id: "0_pMB8wPaOQ", title: "Dabur — Qawwali", brand: "Dabur", category: "Social Content & Campaigns" },
  { id: "Eax6mbZbKYg", title: "Smile Train", brand: "Smile Train", category: "Social Content & Campaigns" },

  // Motion Graphics
  { id: "3JLtrWH5YNw", title: "Travel Guard Plus", brand: "Travel Guard", category: "Motion Graphics" },
  { id: "7TOpner6VAk", title: "HFS — National Handloom Day", brand: "HFS", category: "Motion Graphics", short: true },
  { id: "kqduACnEcFg", title: "Harvest Plus — Poshanpa", brand: "Harvest Plus", category: "Motion Graphics" },

  // AI Visuals & Videos — (client to populate)
  // Color Grading — (client to populate)
];

/* Brands Niraj has worked on (derived from real project work). TODO: swap text
   wordmarks for actual brand logo assets when provided. */
const BRANDS = [
  "Bingo (ITC)", "Yippee (ITC)", "MuscleBlaze", "Waaree", "Dabur",
  "Smile Train", "Greenply", "EbixCash", "Bureau", "Harvest Plus",
  "Travel Guard", "HFS",
];

/* Software & AI tools — PLACEHOLDER. TODO: confirm exact stack from Niraj's resume. */
const TOOLS: { group: string; items: string[] }[] = [
  { group: "Editing & Post", items: ["Adobe Premiere Pro", "DaVinci Resolve", "Final Cut Pro"] },
  { group: "Motion & VFX", items: ["After Effects", "Cinema 4D", "Blender"] },
  { group: "Design", items: ["Photoshop", "Illustrator"] },
  { group: "Color Grading", items: ["DaVinci Resolve", "Baselight"] },
  { group: "AI Tools", items: ["Runway", "Midjourney", "ElevenLabs", "Topaz Video AI", "Sora"] },
];

const TESTIMONIALS = [
  {
    id: 1,
    quote: "Niraj understood our brand inside-out and delivered edits that elevated every touchpoint. A genuine craftsman.",
    name: "Sarah Chen",
    role: "Head of Brand, Frontify",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop&auto=format",
  },
  {
    id: 2,
    quote: "World-class motion work that made our launch unforgettable. Fast, precise, and always on-brief.",
    name: "Marcus Wells",
    role: "VP Marketing, Fresco",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&auto=format",
  },
  {
    id: 3,
    quote: "The final films were 3× more engaging than anything we'd made internally. An absolute joy to work with.",
    name: "Priya Sharma",
    role: "Creative Director, UKTV",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop&auto=format",
  },
];

const thumb = (id: string) => `https://img.youtube.com/vi/${id}/hqdefault.jpg`;
const embed = (id: string) => `https://www.youtube.com/embed/${id}?autoplay=1&rel=0`;

/* ------------------------------------------------------------------------- */

function Nav({ onShowreel }: { onShowreel: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const links = [
    { label: "Work", href: "#work" },
    { label: "Brands", href: "#brands" },
    { label: "Tools", href: "#tools" },
    { label: "Contact", href: "#contact" },
  ];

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
            {PROFILE.name}
          </span>
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
          {links.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="transition-opacity hover:opacity-60"
              style={{ fontSize: 14, fontWeight: 500, color: "var(--foreground)" }}
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noreferrer"
            className="hidden md:flex items-center gap-1.5 rounded-full px-4 py-2 transition-all hover:opacity-80"
            style={{ background: "var(--accent)", color: "var(--accent-foreground)", fontSize: 13, fontWeight: 600 }}
          >
            <Linkedin size={13} />
            Connect
          </a>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="flex items-center justify-center rounded-full md:hidden"
            style={{ width: 36, height: 36, background: "var(--secondary)" }}
          >
            <Menu size={16} />
          </button>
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
            {links.map((item) => (
              <a key={item.label} href={item.href} style={{ fontSize: 15, fontWeight: 500 }} onClick={() => setMenuOpen(false)}>
                {item.label}
              </a>
            ))}
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1.5 rounded-full px-4 py-2 w-fit"
              style={{ background: "var(--accent)", color: "var(--accent-foreground)", fontSize: 13, fontWeight: 600 }}
            >
              <Linkedin size={13} /> Connect
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

function VideoModal({ videoId, onClose }: { videoId: string; onClose: () => void }) {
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
          <iframe
            src={embed(videoId)}
            title="Video"
            className="w-full h-full rounded-lg"
            style={{ border: "none" }}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
          <button
            onClick={onClose}
            className="absolute -top-10 right-0 flex items-center justify-center rounded-full transition-opacity hover:opacity-80"
            style={{ width: 36, height: 36, background: "rgba(255,255,255,0.15)", backdropFilter: "blur(8px)", color: "#fff" }}
          >
            <X size={16} />
          </button>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

function Hero({ onPlay }: { onPlay: (id: string) => void }) {
  const reel = WORK[0]; // Bingo Raghu — awarded flagship
  return (
    <section
      className="min-h-screen flex flex-col justify-center pb-16 pt-32 px-6"
      style={{ background: "var(--background)" }}
    >
      <div className="max-w-7xl mx-auto w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: intro */}
          <div className="flex flex-col gap-7">
            <div className="flex items-center gap-2">
              <div style={{ width: 8, height: 8, borderRadius: "50%", background: "var(--accent)" }} />
              <span style={{ fontSize: 13, fontWeight: 500, color: "var(--muted-foreground)", letterSpacing: "0.04em" }}>
                {PROFILE.role}
              </span>
            </div>

            <h1
              style={{
                fontSize: "clamp(44px, 6.5vw, 84px)",
                fontWeight: 700,
                lineHeight: 0.98,
                letterSpacing: "-0.04em",
                color: "var(--foreground)",
                maxWidth: "14ch",
              }}
            >
              Motion that
              <br />
              <span style={{ fontStyle: "italic", fontWeight: 300 }}>moves</span> people.
            </h1>

            <p
              style={{
                fontSize: "clamp(15px, 1.6vw, 19px)",
                color: "var(--muted-foreground)",
                maxWidth: "44ch",
                lineHeight: 1.5,
              }}
            >
              {PROFILE.intro}
            </p>

            <div className="flex items-center gap-4 flex-wrap">
              <a
                href="#work"
                className="flex items-center gap-1 rounded-full px-6 py-3 transition-all hover:scale-[1.02]"
                style={{ background: "var(--foreground)", color: "var(--primary-foreground)", fontSize: 14, fontWeight: 600 }}
              >
                View Work
                <ArrowUpRight size={14} />
              </a>
              <div className="flex items-center gap-2" style={{ color: "var(--muted-foreground)", fontSize: 13 }}>
                <Trophy size={14} style={{ color: "var(--accent)" }} />
                ICMA 2025 Gold · Campaign Digital Crest 2025
              </div>
            </div>
          </div>

          {/* Right: single showreel video */}
          <div
            className="relative rounded-2xl overflow-hidden cursor-pointer group"
            style={{ aspectRatio: "16/9", background: "var(--muted)" }}
            onClick={() => onPlay(reel.id)}
          >
            <img src={thumb(reel.id)} alt="Showreel" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3" style={{ background: "rgba(0,0,0,0.35)" }}>
              <motion.div
                whileHover={{ scale: 1.08 }}
                className="flex items-center justify-center rounded-full"
                style={{ width: 72, height: 72, background: "rgba(255,255,255,0.15)", backdropFilter: "blur(12px)", border: "1px solid rgba(255,255,255,0.25)" }}
              >
                <Play size={26} fill="white" color="white" />
              </motion.div>
              <p style={{ fontSize: 12, color: "rgba(255,255,255,0.8)", fontWeight: 600, letterSpacing: "0.08em" }}>
                WATCH THE SHOWREEL
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Brands() {
  return (
    <section id="brands" className="py-14 px-6 border-t border-b overflow-hidden" style={{ borderColor: "var(--border)", background: "var(--secondary)" }}>
      <div className="max-w-7xl mx-auto">
        <p style={{ fontSize: 11, fontWeight: 600, letterSpacing: "0.12em", color: "var(--muted-foreground)", textAlign: "center", marginBottom: 24 }}>
          BRANDS I'VE WORKED WITH
        </p>
        <div className="flex flex-wrap justify-center gap-x-10 gap-y-4">
          {BRANDS.map((c) => (
            <span
              key={c}
              style={{ fontSize: "clamp(16px, 2.2vw, 24px)", fontWeight: 700, color: "var(--muted-foreground)", opacity: 0.5, letterSpacing: "-0.02em" }}
            >
              {c}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

function WorkGallery({ onPlay }: { onPlay: (id: string) => void }) {
  const [hovered, setHovered] = useState<string | null>(null);
  const [filter, setFilter] = useState<"All" | Category>("All");
  const filters: ("All" | Category)[] = ["All", ...CATEGORIES];

  const filtered = filter === "All" ? WORK : WORK.filter((w) => w.category === filter);

  return (
    <section id="work" className="py-24 px-6" style={{ background: "var(--background)" }}>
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

        {filtered.length === 0 ? (
          <div
            className="flex flex-col items-center justify-center gap-2 rounded-2xl py-20"
            style={{ border: "1px dashed var(--border)", background: "var(--secondary)" }}
          >
            <p style={{ fontSize: 15, fontWeight: 600, color: "var(--foreground)" }}>Coming soon</p>
            <p style={{ fontSize: 13, color: "var(--muted-foreground)" }}>No projects in “{filter}” yet.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map((w, i) => (
              <motion.div
                key={w.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: (i % 6) * 0.05 }}
                className="relative rounded-2xl overflow-hidden cursor-pointer group"
                style={{ aspectRatio: "16/9", background: "var(--muted)" }}
                onMouseEnter={() => setHovered(w.id)}
                onMouseLeave={() => setHovered(null)}
                onClick={() => onPlay(w.id)}
              >
                <img
                  src={thumb(w.id)}
                  alt={w.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div
                  className="absolute inset-0 transition-opacity duration-300"
                  style={{
                    background: "linear-gradient(to top, rgba(0,0,0,0.82) 0%, rgba(0,0,0,0) 55%)",
                    opacity: hovered === w.id ? 1 : 0.75,
                  }}
                />

                {/* Play affordance */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div
                    className="flex items-center justify-center rounded-full transition-all duration-300"
                    style={{
                      width: 52,
                      height: 52,
                      background: hovered === w.id ? "var(--accent)" : "rgba(0,0,0,0.45)",
                      backdropFilter: "blur(6px)",
                      transform: hovered === w.id ? "scale(1)" : "scale(0.85)",
                    }}
                  >
                    <Play size={18} fill={hovered === w.id ? "#0f0f0f" : "#fff"} color={hovered === w.id ? "#0f0f0f" : "#fff"} />
                  </div>
                </div>

                {w.short && (
                  <span
                    className="absolute top-2.5 right-2.5 rounded-full px-2 py-0.5"
                    style={{ fontSize: 10, fontWeight: 700, background: "rgba(255,255,255,0.2)", color: "#fff", backdropFilter: "blur(4px)" }}
                  >
                    SHORT
                  </span>
                )}

                <div className="absolute bottom-0 left-0 right-0 p-5">
                  {/* Awards above title */}
                  {w.awards && w.awards.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mb-2">
                      {w.awards.map((a) => (
                        <span
                          key={a}
                          className="flex items-center gap-1 rounded-full px-2 py-0.5"
                          style={{ fontSize: 10, fontWeight: 700, background: "var(--accent)", color: "#0f0f0f" }}
                        >
                          <Trophy size={9} />
                          {a}
                        </span>
                      ))}
                    </div>
                  )}
                  <div className="flex items-end justify-between gap-2">
                    <div>
                      <p style={{ fontSize: 11, fontWeight: 600, color: "rgba(255,255,255,0.65)", letterSpacing: "0.02em", marginBottom: 2 }}>
                        {w.brand} · {w.category}
                      </p>
                      <p style={{ fontSize: "clamp(14px, 1.5vw, 17px)", fontWeight: 600, color: "#fff", lineHeight: 1.2 }}>
                        {w.title}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

function Tools() {
  return (
    <section id="tools" className="py-24 px-6 border-t" style={{ background: "var(--secondary)", borderColor: "var(--border)" }}>
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <div className="lg:sticky lg:top-24">
            <p style={{ fontSize: 12, fontWeight: 600, letterSpacing: "0.1em", color: "var(--muted-foreground)", marginBottom: 16 }}>
              WHAT I WORK WITH
            </p>
            <h2 style={{ fontSize: "clamp(32px, 5vw, 52px)", fontWeight: 700, letterSpacing: "-0.03em", lineHeight: 1.05, marginBottom: 20 }}>
              Software &<br />
              <span style={{ fontStyle: "italic", fontWeight: 300 }}>AI tools.</span>
            </h2>
            <p style={{ fontSize: 16, color: "var(--muted-foreground)", lineHeight: 1.6, maxWidth: "38ch" }}>
              The toolkit behind the edits — from timeline to final grade, plus the AI tools that speed up the craft.
            </p>
          </div>

          <div className="flex flex-col divide-y" style={{ borderColor: "var(--border)" }}>
            {TOOLS.map((t) => (
              <div key={t.group} className="py-6">
                <p style={{ fontSize: 12, fontWeight: 600, color: "var(--muted-foreground)", letterSpacing: "0.06em", marginBottom: 12 }}>
                  {t.group}
                </p>
                <div className="flex flex-wrap gap-2">
                  {t.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-full px-3.5 py-1.5"
                      style={{ fontSize: 13, fontWeight: 500, background: "var(--background)", color: "var(--foreground)", border: "1px solid var(--border)" }}
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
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
              KIND WORDS
            </p>
            <h2 style={{ fontSize: "clamp(28px, 4vw, 48px)", fontWeight: 700, letterSpacing: "-0.03em", lineHeight: 1.05 }}>
              What clients say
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

function Contact() {
  return (
    <section id="contact" className="py-24 px-6" style={{ background: "#0f0f0f" }}>
      <div className="max-w-7xl mx-auto flex flex-col items-center text-center gap-8">
        <p style={{ fontSize: 12, fontWeight: 600, letterSpacing: "0.1em", color: "rgba(245,244,240,0.5)" }}>
          LET'S CONNECT
        </p>
        <h2
          style={{
            fontSize: "clamp(36px, 7vw, 88px)",
            fontWeight: 700,
            letterSpacing: "-0.04em",
            lineHeight: 0.95,
            color: "#f5f4f0",
          }}
        >
          Let's make<br />
          <span style={{ fontStyle: "italic", fontWeight: 300 }}>something move.</span>
        </h2>
        <div className="flex items-center gap-3 flex-wrap justify-center">
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 rounded-full px-8 py-4 transition-all hover:scale-[1.02]"
            style={{ background: "var(--accent)", color: "var(--accent-foreground)", fontSize: 16, fontWeight: 700 }}
          >
            <Linkedin size={18} />
            Connect on LinkedIn
          </a>
          <a
            href={`mailto:${PROFILE.email}`}
            className="flex items-center gap-2 rounded-full px-8 py-4 transition-all border hover:opacity-80"
            style={{ borderColor: "rgba(245,244,240,0.2)", color: "#f5f4f0", fontSize: 16, fontWeight: 600 }}
          >
            <Mail size={18} />
            Email
          </a>
        </div>
        <p style={{ fontSize: 14, color: "rgba(245,244,240,0.35)" }}>
          {PROFILE.role} · Available for freelance & collaborations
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
            <div style={{ width: 8, height: 8, background: "#0f0f0f", borderRadius: "50%" }} />
          </div>
          <span style={{ fontSize: 14, fontWeight: 700, color: "#f5f4f0" }}>{PROFILE.name}</span>
        </div>

        <div className="flex flex-wrap gap-6">
          {[
            { label: "Work", href: "#work" },
            { label: "Brands", href: "#brands" },
            { label: "Tools", href: "#tools" },
            { label: "Contact", href: "#contact" },
            { label: "YouTube", href: PROFILE.youtube },
            { label: "LinkedIn", href: PROFILE.linkedin },
          ].map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.href.startsWith("http") ? "_blank" : undefined}
              rel={link.href.startsWith("http") ? "noreferrer" : undefined}
              className="transition-opacity hover:opacity-60"
              style={{ fontSize: 13, color: "rgba(245,244,240,0.5)", fontWeight: 500 }}
            >
              {link.label}
            </a>
          ))}
        </div>

        <p style={{ fontSize: 12, color: "rgba(245,244,240,0.25)" }}>
          © {"2025"} {PROFILE.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default function App() {
  const [video, setVideo] = useState<string | null>(null);

  return (
    <div style={{ background: "var(--background)", minHeight: "100dvh" }}>
      <Nav onShowreel={() => setVideo(WORK[0].id)} />
      {video && <VideoModal videoId={video} onClose={() => setVideo(null)} />}
      <Hero onPlay={setVideo} />
      <Brands />
      <WorkGallery onPlay={setVideo} />
      <Tools />
      <Testimonials />
      <Contact />
      <Footer />
    </div>
  );
}
