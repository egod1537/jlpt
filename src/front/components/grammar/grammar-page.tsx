"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ChevronRight, Search } from "lucide-react";
import { GrammarSetTypeIcon } from "@/components/grammar/set-type-icon";
import { Input } from "@/components/ui/input";
import type { GrammarBookRecord } from "@back/lib/grammar/types";
import { grammarSets, type GrammarSetType } from "@/lib/grammar";

type TypeFilter = "all" | GrammarSetType;

const typeLabels: Record<GrammarSetType, string> = {
  flashcard: "플래시카드",
  book: "책",
};

export function GrammarPage({ books }: { books?: GrammarBookRecord[] }) {
  const [query, setQuery] = useState("");
  const [type, setType] = useState<TypeFilter>("all");
  const available = books ?? grammarSets.map((set) => ({ ...set, noteCount: set.pointIds.length }));
  const normalized = query.trim().toLocaleLowerCase();
  const visible = useMemo(() => available.filter((set) => {
    if (type !== "all" && set.type !== type) return false;
    return !normalized || [set.title, set.description, set.level, typeLabels[set.type]].join(" ").toLocaleLowerCase().includes(normalized);
  }), [available, normalized, type]);

  const cardCount = available.filter((set) => set.type === "flashcard").length;
  const bookCount = available.length - cardCount;

  return <div className="mx-auto max-w-3xl">
    <header>
      <h1 className="text-2xl font-black tracking-tight">문법 세트</h1>
      <p className="mt-1 text-sm text-app-muted">{available.length}개 세트 · 카드 {cardCount} · 책 {bookCount}</p>
    </header>

    <div className="relative mt-5">
      <label htmlFor="grammar-search" className="sr-only">문법 세트 검색</label>
      <Search aria-hidden="true" className="pointer-events-none absolute left-3 top-3.5 h-4 w-4 text-app-muted" />
      <Input id="grammar-search" className="pl-10" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="문법 세트 검색..." />
    </div>

    <div className="-mx-4 mt-3 flex gap-2 overflow-x-auto px-4 pb-1" aria-label="세트 타입 필터">{([
      ["all", "전체"],
      ["flashcard", "카드"],
      ["book", "책"],
    ] as const).map(([value, label]) => <button key={value} type="button" aria-pressed={type === value} onClick={() => setType(value)} className={`min-h-11 shrink-0 rounded-full px-4 text-sm font-bold ${type === value ? "bg-app-accent-surface text-app-text" : "bg-app-surface text-app-muted ring-1 ring-app-border"}`}>{label}</button>)}</div>

    <section className="mt-6 rounded-xl border border-app-border bg-app-surface p-2" aria-labelledby="grammar-list-heading">
      <div className="flex min-h-11 items-center justify-between gap-3 px-2 py-1">
        <h2 id="grammar-list-heading" className="text-xs font-black uppercase tracking-wider text-app-muted">모든 문법 세트</h2>
        <span className="text-xs font-bold text-app-muted">{visible.length}개</span>
      </div>
      {visible.length ? <div>{visible.map((set) => <Link key={set.id} href={`/grammar/${set.id}`} aria-label={`${set.title} 열기`} className="group flex min-h-14 items-center gap-3 rounded-lg border border-transparent px-2 py-1.5 hover:border-app-border hover:bg-app-raised focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-app-focus">
        <GrammarSetTypeIcon type={set.type} />
        <div className="min-w-0 flex-1">
          <h3 className="truncate text-sm font-semibold group-hover:text-app-accent">{set.title}</h3>
          <span className="mt-0.5 block truncate text-[11px] text-app-muted">{set.noteCount}개 문형 · {set.level} · {typeLabels[set.type]}</span>
        </div>
        <ChevronRight aria-hidden="true" className="h-4 w-4 shrink-0 text-app-muted transition-transform group-hover:translate-x-0.5 group-hover:text-app-accent" />
      </Link>)}</div> : <div className="px-4 py-10 text-center">
        <p className="text-sm text-app-muted">조건에 맞는 문법 세트가 없습니다.</p>
        <button type="button" onClick={() => { setQuery(""); setType("all"); }} className="mt-2 min-h-11 rounded-lg px-4 text-sm font-bold text-app-accent hover:bg-app-raised">필터 초기화</button>
      </div>}
    </section>
  </div>;
}
