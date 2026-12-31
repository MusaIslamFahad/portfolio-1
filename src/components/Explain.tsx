"use client";
import { createContext, useContext, useEffect, useState } from "react";
import type { Claim as ClaimData, Level } from "@/content";

export const levels: Record<Level, { name: string; dot: string }> = {
  open: { name: "Open it yourself", dot: "#e03e2d" },
  measured: { name: "Measured, conditions stated", dot: "#f0a500" },
  stated: { name: "My own account", dot: "#2438b8" },
};

export const Ctx = createContext<{ on: boolean; show: (c: ClaimData) => void }>({ on: false, show: () => {} });

export function Claim({ claim }: { claim: ClaimData }) {
  const { on, show } = useContext(Ctx);
  if (!on) return <span className="claim">{claim.text}</span>;
  return (
    <button className="claim" data-level={claim.level} onClick={() => show(claim)}>
      {claim.text}
      <span className="sr-only"> (show evidence: {levels[claim.level].name})</span>
    </button>
  );
}

export function Evidence({ claim, close }: { claim: ClaimData; close: () => void }) {
  useEffect(() => {
    const key = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [close]);
  return (
    <aside aria-live="polite" className="fixed inset-x-3 bottom-3 z-30 max-h-[60vh] overflow-auto rounded-lg border border-ink bg-white p-5 shadow-xl md:left-auto md:w-96">
      <div className="flex items-center justify-between gap-4 font-mono text-xs">
        <span className="flex items-center gap-2">
          <i className="h-2.5 w-2.5 rounded-full" style={{ background: levels[claim.level].dot }} />
          {levels[claim.level].name}
        </span>
        <button onClick={close} className="cursor-pointer underline">Close</button>
      </div>
      <p className="mt-3 font-serif text-xl leading-snug">{claim.text}</p>
      <p className="mt-2 text-sm text-muted">{claim.proof}</p>
      {claim.href && <a href={claim.href} target="_blank" rel="noreferrer" className="mt-3 inline-block text-sm">{claim.linkLabel ?? "Open"} ↗</a>}
    </aside>
  );
}

export function useEvidence() {
  return useState<ClaimData | null>(null);
}
