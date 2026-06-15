import {
  Film,
  Undo2,
  Redo2,
  Share2,
  Download,
  Settings,
  ChevronDown,
  Scissors,
} from "lucide-react";

interface TopBarProps {
  projectName: string;
  onProjectNameChange: (name: string) => void;
}

export function TopBar({ projectName, onProjectNameChange }: TopBarProps) {
  return (
    <div
      className="flex items-center justify-between px-3 border-b"
      style={{
        height: 44,
        background: "var(--panel-bg)",
        borderColor: "var(--panel-border)",
      }}
    >
      {/* Left: Logo + project name */}
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-1.5 pr-3 border-r" style={{ borderColor: "var(--panel-border)" }}>
          <div
            className="flex items-center justify-center rounded"
            style={{ width: 26, height: 26, background: "var(--primary)" }}
          >
            <Film size={14} color="#fff" />
          </div>
          <span className="text-foreground" style={{ fontSize: 13, fontWeight: 600, letterSpacing: "0.02em" }}>
            CutStudio
          </span>
        </div>

        <input
          value={projectName}
          onChange={(e) => onProjectNameChange(e.target.value)}
          className="bg-transparent text-foreground focus:outline-none focus:bg-secondary rounded px-1.5 py-0.5 transition-colors"
          style={{ fontSize: 12, fontWeight: 500, minWidth: 120 }}
        />
      </div>

      {/* Center: Tool actions */}
      <div className="flex items-center gap-0.5">
        {[
          { icon: <Undo2 size={14} />, label: "Undo" },
          { icon: <Redo2 size={14} />, label: "Redo" },
          { icon: <Scissors size={14} />, label: "Cut" },
        ].map((tool) => (
          <button
            key={tool.label}
            title={tool.label}
            className="flex items-center justify-center rounded transition-colors hover:bg-secondary"
            style={{ width: 30, height: 30, color: "var(--muted-foreground)" }}
          >
            {tool.icon}
          </button>
        ))}
      </div>

      {/* Right: Export */}
      <div className="flex items-center gap-2">
        <button
          className="flex items-center justify-center rounded transition-colors hover:bg-secondary"
          style={{ width: 30, height: 30, color: "var(--muted-foreground)" }}
          title="Settings"
        >
          <Settings size={14} />
        </button>
        <button
          className="flex items-center justify-center rounded transition-colors hover:bg-secondary"
          style={{ width: 30, height: 30, color: "var(--muted-foreground)" }}
          title="Share"
        >
          <Share2 size={14} />
        </button>
        <button
          className="flex items-center gap-1.5 rounded px-3 transition-colors"
          style={{
            height: 28,
            background: "var(--primary)",
            color: "#fff",
            fontSize: 12,
            fontWeight: 500,
          }}
        >
          <Download size={12} />
          Export
          <ChevronDown size={11} style={{ opacity: 0.7 }} />
        </button>
      </div>
    </div>
  );
}
