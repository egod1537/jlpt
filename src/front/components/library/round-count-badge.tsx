import { RotateCcw } from "lucide-react";

export function RoundCountBadge({ count, showLabel = false }: { count: number; showLabel?: boolean }) {
  const rounds = Number.isFinite(count) ? Math.max(0, Math.floor(count)) : 0;
  const display = rounds > 99 ? "99+" : String(rounds);
  const active = rounds > 0;
  return <span
    data-round-count={rounds}
    aria-label={`${rounds}회독 완료`}
    title={`${rounds}회독 완료`}
    className="inline-flex shrink-0 items-center gap-1.5"
  >
    <span aria-hidden="true" className={`relative flex h-9 w-9 items-center justify-center rounded-full border ${active ? "border-app-accent bg-app-accent-surface text-app-accent" : "border-app-border bg-app-raised text-app-muted"}`}>
      <RotateCcw className="absolute h-7 w-7 stroke-[1.5] opacity-60" />
      <span className={`relative flex h-5 min-w-5 items-center justify-center rounded-full bg-app-surface px-1 font-mono text-[10px] font-black leading-none tabular-nums ${display.length > 2 ? "tracking-tighter" : ""}`}>{display}</span>
    </span>
    {showLabel ? <span aria-hidden="true" className="text-xs font-bold text-app-muted">회독</span> : null}
  </span>;
}
