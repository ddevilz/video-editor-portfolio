import { useState } from "react";
import {
  SlidersHorizontal,
  Palette,
  Crop,
  Wand2,
  ChevronDown,
  ChevronRight,
} from "lucide-react";

interface Section {
  id: string;
  label: string;
  icon: React.ReactNode;
}

const SECTIONS: Section[] = [
  { id: "transform", label: "Transform", icon: <Crop size={12} /> },
  { id: "color", label: "Color Grading", icon: <Palette size={12} /> },
  { id: "audio", label: "Audio", icon: <SlidersHorizontal size={12} /> },
  { id: "effects", label: "Effects", icon: <Wand2 size={12} /> },
];

function Slider({ label, value, min = 0, max = 100, unit = "", onChange }: {
  label: string;
  value: number;
  min?: number;
  max?: number;
  unit?: string;
  onChange: (v: number) => void;
}) {
  return (
    <div className="flex flex-col gap-1">
      <div className="flex items-center justify-between">
        <span style={{ fontSize: 10, color: "var(--muted-foreground)" }}>{label}</span>
        <span style={{ fontSize: 10, color: "var(--foreground)", fontFamily: "'JetBrains Mono', monospace" }}>
          {value}{unit}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        value={value}
        onChange={(e) => onChange(+e.target.value)}
        className="w-full cursor-pointer"
        style={{ accentColor: "var(--primary)", height: 3 }}
      />
    </div>
  );
}

export function PropertiesPanel() {
  const [expanded, setExpanded] = useState<Set<string>>(new Set(["transform", "color"]));
  const [props, setProps] = useState({
    opacity: 100, scale: 100, rotation: 0, posX: 0, posY: 0,
    brightness: 0, contrast: 0, saturation: 0, temperature: 0, hue: 0,
    volume: 100, balance: 0,
    blur: 0, sharpen: 0, vignette: 0,
  });

  const set = (key: keyof typeof props) => (v: number) =>
    setProps((p) => ({ ...p, [key]: v }));

  function toggle(id: string) {
    setExpanded((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  }

  return (
    <div
      className="flex flex-col h-full border-l overflow-y-auto"
      style={{ width: 220, background: "var(--panel-bg)", borderColor: "var(--panel-border)", scrollbarWidth: "none" }}
    >
      {/* Header */}
      <div
        className="flex items-center justify-between px-3 border-b"
        style={{ height: 36, borderColor: "var(--panel-border)", flexShrink: 0 }}
      >
        <span style={{ fontSize: 11, fontWeight: 600, color: "var(--foreground)" }}>Properties</span>
        <span style={{ fontSize: 10, color: "var(--accent)" }}>interview_main.mp4</span>
      </div>

      {/* Clip info */}
      <div className="px-3 py-2 border-b" style={{ borderColor: "var(--panel-border)" }}>
        <div className="rounded overflow-hidden" style={{ aspectRatio: "16/9", background: "#000" }}>
          <img
            src="https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=220&h=124&fit=crop&auto=format"
            alt="Clip preview"
            className="w-full h-full object-cover opacity-80"
          />
        </div>
        <div className="mt-1.5 flex items-center justify-between">
          <span style={{ fontSize: 10, color: "var(--muted-foreground)" }}>Start</span>
          <span style={{ fontSize: 10, fontFamily: "'JetBrains Mono', monospace", color: "var(--foreground)" }}>00:00:00:12</span>
        </div>
        <div className="flex items-center justify-between">
          <span style={{ fontSize: 10, color: "var(--muted-foreground)" }}>Duration</span>
          <span style={{ fontSize: 10, fontFamily: "'JetBrains Mono', monospace", color: "var(--foreground)" }}>00:02:34:00</span>
        </div>
      </div>

      {/* Sections */}
      {SECTIONS.map((section) => (
        <div key={section.id} className="border-b" style={{ borderColor: "var(--panel-border)" }}>
          <button
            className="flex items-center justify-between w-full px-3 py-2 hover:bg-secondary transition-colors"
            onClick={() => toggle(section.id)}
          >
            <div className="flex items-center gap-1.5" style={{ color: "var(--foreground)" }}>
              {section.icon}
              <span style={{ fontSize: 11, fontWeight: 500 }}>{section.label}</span>
            </div>
            {expanded.has(section.id)
              ? <ChevronDown size={11} style={{ color: "var(--muted-foreground)" }} />
              : <ChevronRight size={11} style={{ color: "var(--muted-foreground)" }} />}
          </button>

          {expanded.has(section.id) && (
            <div className="px-3 pb-3 flex flex-col gap-3">
              {section.id === "transform" && (
                <>
                  <Slider label="Opacity" value={props.opacity} unit="%" onChange={set("opacity")} />
                  <Slider label="Scale" value={props.scale} min={10} max={200} unit="%" onChange={set("scale")} />
                  <Slider label="Rotation" value={props.rotation} min={-180} max={180} unit="°" onChange={set("rotation")} />
                  <div className="flex gap-2">
                    <div className="flex-1">
                      <Slider label="Pos X" value={props.posX} min={-100} max={100} onChange={set("posX")} />
                    </div>
                    <div className="flex-1">
                      <Slider label="Pos Y" value={props.posY} min={-100} max={100} onChange={set("posY")} />
                    </div>
                  </div>
                </>
              )}

              {section.id === "color" && (
                <>
                  <Slider label="Brightness" value={props.brightness} min={-100} max={100} onChange={set("brightness")} />
                  <Slider label="Contrast" value={props.contrast} min={-100} max={100} onChange={set("contrast")} />
                  <Slider label="Saturation" value={props.saturation} min={-100} max={100} onChange={set("saturation")} />
                  <Slider label="Temperature" value={props.temperature} min={-100} max={100} onChange={set("temperature")} />
                  <Slider label="Hue" value={props.hue} min={-180} max={180} unit="°" onChange={set("hue")} />
                </>
              )}

              {section.id === "audio" && (
                <>
                  <Slider label="Volume" value={props.volume} unit="%" onChange={set("volume")} />
                  <Slider label="Balance" value={props.balance} min={-100} max={100} onChange={set("balance")} />
                </>
              )}

              {section.id === "effects" && (
                <>
                  <Slider label="Blur" value={props.blur} unit="px" onChange={set("blur")} />
                  <Slider label="Sharpen" value={props.sharpen} onChange={set("sharpen")} />
                  <Slider label="Vignette" value={props.vignette} unit="%" onChange={set("vignette")} />
                </>
              )}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
