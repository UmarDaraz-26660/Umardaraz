import { deployLog } from "../data/portfolio.js";

export default function DeployLog() {
  const doubled = [...deployLog, ...deployLog];
  return (
    <div
      className="border rounded-sm overflow-hidden font-mono text-[10px] sm:text-xs w-full max-w-full"
      style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-surface)" }}
    >
      {/* Terminal title bar */}
      <div
        className="flex items-center gap-2 px-3 sm:px-4 py-2 sm:py-2.5 border-b"
        style={{ borderColor: "var(--color-border)" }}
      >
        <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full shrink-0" style={{ backgroundColor: "#ef4444" }} />
        <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full shrink-0" style={{ backgroundColor: "var(--color-coral)" }} />
        <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full shrink-0" style={{ backgroundColor: "var(--color-live)" }} />
        <span className="ml-2 sm:ml-3" style={{ color: "var(--color-muted-2)" }}>deploy.log</span>
      </div>

      {/* Scrolling ticker — overflow-hidden keeps it inside the card */}
      <div className="overflow-hidden relative py-2 sm:py-3">
        <div className="flex gap-6 sm:gap-10 animate-scroll whitespace-nowrap px-3 sm:px-4">
          {doubled.map((d, i) => (
            <span key={i} className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              <span style={{ color: "var(--color-muted-2)" }}>$</span>
              <span style={{ color: "var(--color-text)" }}>deployed</span>
              <span style={{ color: "var(--color-accent)" }}>{d.target}</span>
              <span style={{ color: "var(--color-muted)" }}>via {d.host}</span>
              <span
                className="px-1.5 sm:px-2 py-0.5 rounded-full text-[9px] sm:text-[10px] font-medium shrink-0"
                style={{ backgroundColor: "rgba(74,222,128,0.12)", color: "var(--color-live)" }}
              >
                ● live
              </span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
