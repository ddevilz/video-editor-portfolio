import { useState } from "react";
import {
  Video,
  Music,
  Image,
  Type,
  Wand2,
  Plus,
  Search,
  Clock,
  MoreHorizontal,
} from "lucide-react";

type Tab = "media" | "audio" | "text" | "effects";

const MEDIA_CLIPS = [
  { id: "v1", name: "interview_main.mp4", duration: "2:34", type: "video", thumb: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=120&h=68&fit=crop&auto=format" },
  { id: "v2", name: "b-roll_city.mp4", duration: "0:47", type: "video", thumb: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=120&h=68&fit=crop&auto=format" },
  { id: "v3", name: "drone_shot.mp4", duration: "1:12", type: "video", thumb: "https://images.unsplash.com/photo-1519501025264-65ba15a82390?w=120&h=68&fit=crop&auto=format" },
  { id: "v4", name: "product_closeup.mp4", duration: "0:23", type: "video", thumb: "https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=120&h=68&fit=crop&auto=format" },
  { id: "i1", name: "title_card.png", duration: "", type: "image", thumb: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=120&h=68&fit=crop&auto=format" },
  { id: "i2", name: "logo_overlay.png", duration: "", type: "image", thumb: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=120&h=68&fit=crop&auto=format" },
];

const AUDIO_CLIPS = [
  { id: "a1", name: "ambient_city.wav", duration: "3:00" },
  { id: "a2", name: "upbeat_bg_music.mp3", duration: "2:18" },
  { id: "a3", name: "voiceover_take2.wav", duration: "1:45" },
  { id: "a4", name: "sfx_whoosh.wav", duration: "0:02" },
];

const TEXT_PRESETS = [
  "Lower Third",
  "Title Card",
  "Subtitle",
  "End Screen",
  "Callout",
  "Kinetic Type",
];

const EFFECTS = [
  "Blur In", "Fade In", "Zoom In", "Shake", "Vignette", "Color Grade",
  "Film Grain", "Glitch", "LUT: Cinematic", "LUT: Warm",
];

export function MediaLibrary() {
  const [tab, setTab] = useState<Tab>("media");
  const [search, setSearch] = useState("");

  const tabs: { id: Tab; icon: React.ReactNode; label: string }[] = [
    { id: "media", icon: <Video size={13} />, label: "Media" },
    { id: "audio", icon: <Music size={13} />, label: "Audio" },
    { id: "text", icon: <Type size={13} />, label: "Text" },
    { id: "effects", icon: <Wand2 size={13} />, label: "Effects" },
  ];

  return (
    <div
      className="flex flex-col h-full border-r"
      style={{ background: "var(--panel-bg)", borderColor: "var(--panel-border)", width: 240 }}
    >
      {/* Tab bar */}
      <div
        className="flex items-center border-b px-1 gap-0.5"
        style={{ borderColor: "var(--panel-border)", height: 36, flexShrink: 0 }}
      >
        {tabs.map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className="flex items-center gap-1 rounded px-2 py-1 transition-colors"
            style={{
              fontSize: 11,
              fontWeight: 500,
              color: tab === t.id ? "var(--foreground)" : "var(--muted-foreground)",
              background: tab === t.id ? "var(--secondary)" : "transparent",
            }}
          >
            {t.icon}
            {t.label}
          </button>
        ))}
      </div>

      {/* Search */}
      <div className="px-2 py-1.5" style={{ flexShrink: 0 }}>
        <div
          className="flex items-center gap-1.5 rounded px-2"
          style={{ height: 26, background: "var(--input-background)" }}
        >
          <Search size={11} style={{ color: "var(--muted-foreground)" }} />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search..."
            className="flex-1 bg-transparent focus:outline-none"
            style={{ fontSize: 11, color: "var(--foreground)" }}
          />
        </div>
      </div>

      {/* Import button */}
      {(tab === "media" || tab === "audio") && (
        <div className="px-2 pb-1.5" style={{ flexShrink: 0 }}>
          <button
            className="flex items-center gap-1.5 w-full justify-center rounded transition-colors hover:opacity-80 border"
            style={{
              height: 26,
              fontSize: 11,
              fontWeight: 500,
              color: "var(--muted-foreground)",
              borderColor: "var(--panel-border)",
              background: "var(--secondary)",
            }}
          >
            <Plus size={11} />
            Import
          </button>
        </div>
      )}

      {/* Content */}
      <div className="flex-1 overflow-y-auto px-2 pb-2" style={{ scrollbarWidth: "none" }}>
        {tab === "media" && (
          <div className="grid grid-cols-2 gap-1">
            {MEDIA_CLIPS.filter((c) =>
              c.name.toLowerCase().includes(search.toLowerCase())
            ).map((clip) => (
              <div
                key={clip.id}
                className="rounded overflow-hidden cursor-grab group relative"
                style={{ background: "var(--secondary)" }}
                draggable
              >
                <div className="relative" style={{ aspectRatio: "16/9", background: "#000" }}>
                  <img src={clip.thumb} alt={clip.name} className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity" />
                  {clip.duration && (
                    <span
                      className="absolute bottom-0.5 right-0.5 rounded px-1"
                      style={{ fontSize: 9, fontFamily: "'JetBrains Mono', monospace", background: "rgba(0,0,0,0.7)", color: "#fff" }}
                    >
                      {clip.duration}
                    </span>
                  )}
                  {clip.type === "video" && (
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <div className="rounded-full flex items-center justify-center" style={{ width: 20, height: 20, background: "rgba(0,0,0,0.6)" }}>
                        <Video size={9} color="#fff" />
                      </div>
                    </div>
                  )}
                </div>
                <p className="px-1 py-0.5 truncate" style={{ fontSize: 10, color: "var(--muted-foreground)" }}>
                  {clip.name}
                </p>
              </div>
            ))}
          </div>
        )}

        {tab === "audio" && (
          <div className="flex flex-col gap-0.5">
            {AUDIO_CLIPS.filter((a) =>
              a.name.toLowerCase().includes(search.toLowerCase())
            ).map((clip) => (
              <div
                key={clip.id}
                className="flex items-center gap-2 rounded px-2 py-1.5 cursor-grab hover:bg-secondary transition-colors group"
                draggable
              >
                <div className="rounded flex items-center justify-center flex-shrink-0" style={{ width: 28, height: 28, background: "var(--clip-audio)" }}>
                  <Music size={12} style={{ color: "#4ade80" }} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="truncate" style={{ fontSize: 11, color: "var(--foreground)" }}>{clip.name}</p>
                  <p style={{ fontSize: 10, color: "var(--muted-foreground)", fontFamily: "'JetBrains Mono', monospace" }}>
                    <Clock size={9} className="inline mr-0.5" />
                    {clip.duration}
                  </p>
                </div>
                <button className="opacity-0 group-hover:opacity-100 transition-opacity">
                  <MoreHorizontal size={12} style={{ color: "var(--muted-foreground)" }} />
                </button>
              </div>
            ))}
          </div>
        )}

        {tab === "text" && (
          <div className="flex flex-col gap-1">
            {TEXT_PRESETS.filter((t) => t.toLowerCase().includes(search.toLowerCase())).map((preset) => (
              <button
                key={preset}
                className="flex items-center gap-2 rounded px-2 py-2 hover:bg-secondary transition-colors text-left group"
                draggable
              >
                <div className="rounded flex items-center justify-center flex-shrink-0" style={{ width: 32, height: 20, background: "var(--clip-text)", border: "1px solid rgba(167,139,250,0.3)" }}>
                  <Type size={10} style={{ color: "#c4b5fd" }} />
                </div>
                <span style={{ fontSize: 11, color: "var(--foreground)" }}>{preset}</span>
              </button>
            ))}
          </div>
        )}

        {tab === "effects" && (
          <div className="flex flex-col gap-0.5">
            {EFFECTS.filter((e) => e.toLowerCase().includes(search.toLowerCase())).map((effect) => (
              <button
                key={effect}
                className="flex items-center gap-2 rounded px-2 py-1.5 hover:bg-secondary transition-colors text-left"
                draggable
              >
                <Wand2 size={12} style={{ color: "var(--accent)" }} />
                <span style={{ fontSize: 11, color: "var(--foreground)" }}>{effect}</span>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
