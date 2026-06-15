import { useState, useRef, useCallback } from "react";
import {
  Plus,
  Lock,
  Eye,
  EyeOff,
  Volume2,
  VolumeX,
  ChevronDown,
  Video,
  Music,
  Type,
} from "lucide-react";

interface Clip {
  id: string;
  name: string;
  start: number; // seconds
  duration: number;
  type: "video" | "audio" | "text";
  color: string;
}

interface Track {
  id: string;
  name: string;
  type: "video" | "audio" | "text";
  muted: boolean;
  locked: boolean;
  visible: boolean;
  clips: Clip[];
}

const INITIAL_TRACKS: Track[] = [
  {
    id: "v1", name: "Video 1", type: "video", muted: false, locked: false, visible: true,
    clips: [
      { id: "c1", name: "interview_main", start: 0, duration: 154, type: "video", color: "var(--clip-video)" },
      { id: "c2", name: "b-roll_city", start: 160, duration: 47, type: "video", color: "var(--clip-video)" },
      { id: "c3", name: "drone_shot", start: 212, duration: 72, type: "video", color: "var(--clip-video)" },
    ],
  },
  {
    id: "v2", name: "Video 2", type: "video", muted: false, locked: false, visible: true,
    clips: [
      { id: "c4", name: "title_card", start: 2, duration: 8, type: "text", color: "var(--clip-text)" },
    ],
  },
  {
    id: "a1", name: "Audio 1", type: "audio", muted: false, locked: false, visible: true,
    clips: [
      { id: "c5", name: "ambient_city", start: 0, duration: 180, type: "audio", color: "var(--clip-audio)" },
    ],
  },
  {
    id: "a2", name: "Audio 2", type: "audio", muted: false, locked: false, visible: true,
    clips: [
      { id: "c6", name: "voiceover_take2", start: 5, duration: 105, type: "audio", color: "var(--clip-audio)" },
    ],
  },
];

const TOTAL_DURATION = 300; // seconds
const TRACK_HEIGHT = 36;
const HEADER_WIDTH = 160;

function formatTimecode(s: number) {
  const m = Math.floor(s / 60);
  const sec = Math.floor(s % 60);
  return `${String(m).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;
}

interface TimelineProps {
  currentTime: number;
  onSeek: (time: number) => void;
  zoom: number;
  onZoomChange: (z: number) => void;
}

export function Timeline({ currentTime, onSeek, zoom, onZoomChange }: TimelineProps) {
  const [tracks, setTracks] = useState<Track[]>(INITIAL_TRACKS);
  const [selectedClip, setSelectedClip] = useState<string | null>("c1");
  const rulerRef = useRef<HTMLDivElement>(null);

  const pxPerSec = zoom * 0.8; // pixels per second

  function toggleMute(id: string) {
    setTracks((prev) => prev.map((t) => t.id === id ? { ...t, muted: !t.muted } : t));
  }
  function toggleVisible(id: string) {
    setTracks((prev) => prev.map((t) => t.id === id ? { ...t, visible: !t.visible } : t));
  }
  function toggleLock(id: string) {
    setTracks((prev) => prev.map((t) => t.id === id ? { ...t, locked: !t.locked } : t));
  }

  function handleRulerClick(e: React.MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    onSeek(Math.max(0, Math.min(TOTAL_DURATION, x / pxPerSec)));
  }

  // Ruler ticks — every 10s
  const tickInterval = zoom < 2 ? 30 : zoom < 4 ? 10 : 5;
  const ticks = [];
  for (let t = 0; t <= TOTAL_DURATION; t += tickInterval) {
    ticks.push(t);
  }

  return (
    <div
      className="flex flex-col border-t"
      style={{ height: 220, background: "var(--timeline-bg)", borderColor: "var(--panel-border)", flexShrink: 0 }}
    >
      {/* Toolbar */}
      <div
        className="flex items-center justify-between px-3 border-b"
        style={{ height: 28, borderColor: "var(--panel-border)", background: "var(--panel-bg)", flexShrink: 0 }}
      >
        <div className="flex items-center gap-2">
          <button
            className="flex items-center gap-1 rounded px-1.5 py-0.5 hover:bg-secondary transition-colors"
            style={{ fontSize: 10, color: "var(--muted-foreground)" }}
          >
            <Plus size={10} />
            Add Track
          </button>
        </div>
        <div className="flex items-center gap-2">
          <span style={{ fontSize: 10, color: "var(--muted-foreground)" }}>Zoom</span>
          <input
            type="range"
            min={1}
            max={10}
            value={zoom}
            onChange={(e) => onZoomChange(+e.target.value)}
            style={{ width: 80, accentColor: "var(--primary)", height: 3 }}
          />
          <span style={{ fontSize: 10, fontFamily: "'JetBrains Mono', monospace", color: "var(--muted-foreground)", minWidth: 24 }}>
            {zoom}x
          </span>
        </div>
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* Track headers */}
        <div
          className="flex flex-col border-r flex-shrink-0"
          style={{ width: HEADER_WIDTH, borderColor: "var(--panel-border)", overflowY: "auto", scrollbarWidth: "none" }}
        >
          {/* Ruler header spacer */}
          <div style={{ height: 20, flexShrink: 0, borderBottom: "1px solid var(--panel-border)", background: "var(--panel-bg)" }} />

          {tracks.map((track) => (
            <div
              key={track.id}
              className="flex items-center px-2 gap-1 border-b flex-shrink-0"
              style={{
                height: TRACK_HEIGHT,
                borderColor: "var(--track-border)",
                background: "var(--track-bg)",
              }}
            >
              <div style={{ color: "var(--muted-foreground)", flexShrink: 0 }}>
                {track.type === "video" ? <Video size={10} /> : track.type === "audio" ? <Music size={10} /> : <Type size={10} />}
              </div>
              <span className="flex-1 truncate" style={{ fontSize: 10, color: "var(--foreground)" }}>
                {track.name}
              </span>
              <button
                onClick={() => toggleVisible(track.id)}
                style={{ color: track.visible ? "var(--muted-foreground)" : "rgba(107,112,128,0.4)", flexShrink: 0 }}
              >
                {track.visible ? <Eye size={10} /> : <EyeOff size={10} />}
              </button>
              <button
                onClick={() => toggleMute(track.id)}
                style={{ color: track.muted ? "var(--destructive)" : "var(--muted-foreground)", flexShrink: 0 }}
              >
                {track.muted ? <VolumeX size={10} /> : <Volume2 size={10} />}
              </button>
            </div>
          ))}
        </div>

        {/* Timeline tracks area */}
        <div className="flex-1 overflow-auto" style={{ scrollbarWidth: "thin", scrollbarColor: "var(--secondary) transparent" }}>
          <div style={{ width: TOTAL_DURATION * pxPerSec + 40, minWidth: "100%" }}>
            {/* Ruler */}
            <div
              ref={rulerRef}
              className="relative cursor-pointer border-b"
              style={{ height: 20, background: "var(--panel-bg)", borderColor: "var(--panel-border)", flexShrink: 0 }}
              onClick={handleRulerClick}
            >
              {ticks.map((t) => (
                <div
                  key={t}
                  className="absolute top-0 flex flex-col items-center"
                  style={{ left: t * pxPerSec }}
                >
                  <div style={{ width: 1, height: t % (tickInterval * 3) === 0 ? 8 : 4, background: "var(--muted-foreground)", opacity: 0.4 }} />
                  {t % (tickInterval * 3) === 0 && (
                    <span style={{ fontSize: 8, color: "var(--muted-foreground)", fontFamily: "'JetBrains Mono', monospace", marginTop: 1 }}>
                      {formatTimecode(t)}
                    </span>
                  )}
                </div>
              ))}

              {/* Playhead on ruler */}
              <div
                className="absolute top-0 bottom-0 pointer-events-none"
                style={{ left: currentTime * pxPerSec, width: 1, background: "var(--playhead)" }}
              />
            </div>

            {/* Track rows */}
            <div className="relative">
              {tracks.map((track) => (
                <div
                  key={track.id}
                  className="relative border-b"
                  style={{
                    height: TRACK_HEIGHT,
                    borderColor: "var(--track-border)",
                    background: "var(--timeline-bg)",
                  }}
                >
                  {/* Track lane background stripes */}
                  <div className="absolute inset-0" style={{ backgroundImage: "repeating-linear-gradient(90deg, transparent, transparent 59px, rgba(255,255,255,0.015) 59px, rgba(255,255,255,0.015) 60px)" }} />

                  {/* Clips */}
                  {track.clips.map((clip) => (
                    <div
                      key={clip.id}
                      className="absolute top-1 bottom-1 rounded cursor-pointer group transition-opacity"
                      style={{
                        left: clip.start * pxPerSec,
                        width: clip.duration * pxPerSec - 2,
                        background: clip.color,
                        border: selectedClip === clip.id ? "1px solid var(--accent)" : "1px solid rgba(255,255,255,0.08)",
                        opacity: track.visible ? 1 : 0.3,
                      }}
                      onClick={() => setSelectedClip(clip.id)}
                    >
                      <div className="absolute inset-0 flex items-center px-1.5 overflow-hidden">
                        <span
                          className="truncate select-none"
                          style={{ fontSize: 9, color: "rgba(255,255,255,0.75)", fontWeight: 500 }}
                        >
                          {clip.name}
                        </span>
                      </div>
                      {/* Resize handles */}
                      <div className="absolute left-0 top-0 bottom-0 w-1.5 cursor-ew-resize rounded-l opacity-0 group-hover:opacity-100 transition-opacity" style={{ background: "rgba(255,255,255,0.2)" }} />
                      <div className="absolute right-0 top-0 bottom-0 w-1.5 cursor-ew-resize rounded-r opacity-0 group-hover:opacity-100 transition-opacity" style={{ background: "rgba(255,255,255,0.2)" }} />
                    </div>
                  ))}

                  {/* Playhead line */}
                  <div
                    className="absolute top-0 bottom-0 pointer-events-none"
                    style={{ left: currentTime * pxPerSec, width: 1, background: "var(--playhead)", opacity: 0.6, zIndex: 10 }}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Playhead needle (on top of ruler) */}
    </div>
  );
}
