import { useState, useEffect, useRef } from "react";
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
  Maximize2,
  ZoomIn,
  ZoomOut,
} from "lucide-react";

interface PreviewPanelProps {
  currentTime: number;
  duration: number;
  isPlaying: boolean;
  onPlayPause: () => void;
  onSeek: (time: number) => void;
}

function formatTime(seconds: number) {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = Math.floor(seconds % 60);
  const f = Math.floor((seconds % 1) * 30);
  if (h > 0) return `${h}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}:${String(f).padStart(2, "0")}`;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}:${String(f).padStart(2, "0")}`;
}

export function PreviewPanel({
  currentTime,
  duration,
  isPlaying,
  onPlayPause,
  onSeek,
}: PreviewPanelProps) {
  const [volume, setVolume] = useState(80);
  const [muted, setMuted] = useState(false);
  const [zoom, setZoom] = useState(100);
  const progressRef = useRef<HTMLDivElement>(null);

  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;

  function handleProgressClick(e: React.MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = (e.clientX - rect.left) / rect.width;
    onSeek(ratio * duration);
  }

  return (
    <div className="flex flex-col flex-1 min-w-0" style={{ background: "var(--background)" }}>
      {/* Toolbar */}
      <div
        className="flex items-center justify-between px-3 border-b"
        style={{ height: 32, borderColor: "var(--panel-border)", background: "var(--panel-bg)", flexShrink: 0 }}
      >
        <div className="flex items-center gap-1">
          <button
            className="flex items-center gap-1 rounded px-1.5 py-0.5 hover:bg-secondary transition-colors"
            style={{ fontSize: 10, color: "var(--muted-foreground)" }}
            onClick={() => setZoom(Math.max(25, zoom - 25))}
          >
            <ZoomOut size={11} />
          </button>
          <span style={{ fontSize: 10, color: "var(--muted-foreground)", minWidth: 32, textAlign: "center", fontFamily: "'JetBrains Mono', monospace" }}>
            {zoom}%
          </span>
          <button
            className="flex items-center gap-1 rounded px-1.5 py-0.5 hover:bg-secondary transition-colors"
            style={{ fontSize: 10, color: "var(--muted-foreground)" }}
            onClick={() => setZoom(Math.min(200, zoom + 25))}
          >
            <ZoomIn size={11} />
          </button>
        </div>
        <span style={{ fontSize: 10, color: "var(--muted-foreground)" }}>Preview</span>
        <button
          className="rounded hover:bg-secondary transition-colors p-1"
          style={{ color: "var(--muted-foreground)" }}
        >
          <Maximize2 size={11} />
        </button>
      </div>

      {/* Video canvas area */}
      <div className="flex-1 flex items-center justify-center relative" style={{ background: "#080809", minHeight: 0 }}>
        <div
          className="relative"
          style={{
            width: "min(100%, calc(100vh * 16 / 9))",
            aspectRatio: "16/9",
            background: "#000",
            transform: `scale(${zoom / 100})`,
            transformOrigin: "center",
          }}
        >
          <img
            src="https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=1280&h=720&fit=crop&auto=format"
            alt="Video preview"
            className="w-full h-full object-cover"
            style={{ opacity: 0.92 }}
          />

          {/* Safe area guides */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              border: "1px solid rgba(255,255,255,0.08)",
              margin: "5%",
            }}
          />

          {/* Timecode overlay */}
          <div
            className="absolute bottom-2 left-2 rounded px-1.5 py-0.5"
            style={{
              background: "rgba(0,0,0,0.7)",
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 10,
              color: "var(--accent)",
              letterSpacing: "0.05em",
            }}
          >
            {formatTime(currentTime)}
          </div>
        </div>
      </div>

      {/* Transport controls */}
      <div
        className="flex flex-col gap-1.5 px-3 py-2 border-t"
        style={{ background: "var(--panel-bg)", borderColor: "var(--panel-border)", flexShrink: 0 }}
      >
        {/* Progress scrubber */}
        <div
          ref={progressRef}
          className="relative cursor-pointer rounded-full"
          style={{ height: 4, background: "var(--secondary)" }}
          onClick={handleProgressClick}
        >
          <div
            className="absolute inset-y-0 left-0 rounded-full"
            style={{ width: `${progress}%`, background: "var(--accent)" }}
          />
          <div
            className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 rounded-full border-2"
            style={{
              left: `${progress}%`,
              width: 10,
              height: 10,
              background: "#fff",
              borderColor: "var(--accent)",
            }}
          />
        </div>

        {/* Buttons row */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            {/* Volume */}
            <button
              onClick={() => setMuted(!muted)}
              className="rounded hover:bg-secondary transition-colors p-1"
              style={{ color: "var(--muted-foreground)" }}
            >
              {muted ? <VolumeX size={13} /> : <Volume2 size={13} />}
            </button>
            <input
              type="range"
              min={0}
              max={100}
              value={muted ? 0 : volume}
              onChange={(e) => { setVolume(+e.target.value); setMuted(false); }}
              className="cursor-pointer"
              style={{ width: 60, accentColor: "var(--primary)", height: 3 }}
            />
          </div>

          {/* Playback */}
          <div className="flex items-center gap-1">
            <button
              className="rounded hover:bg-secondary transition-colors p-1.5"
              style={{ color: "var(--muted-foreground)" }}
              onClick={() => onSeek(0)}
            >
              <SkipBack size={14} />
            </button>
            <button
              onClick={onPlayPause}
              className="flex items-center justify-center rounded-full transition-colors"
              style={{
                width: 32,
                height: 32,
                background: "var(--primary)",
                color: "#fff",
              }}
            >
              {isPlaying ? <Pause size={14} /> : <Play size={14} />}
            </button>
            <button
              className="rounded hover:bg-secondary transition-colors p-1.5"
              style={{ color: "var(--muted-foreground)" }}
              onClick={() => onSeek(duration)}
            >
              <SkipForward size={14} />
            </button>
          </div>

          {/* Timecode */}
          <div
            className="flex items-center gap-1"
            style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, color: "var(--muted-foreground)" }}
          >
            <span style={{ color: "var(--foreground)" }}>{formatTime(currentTime)}</span>
            <span>/</span>
            <span>{formatTime(duration)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
