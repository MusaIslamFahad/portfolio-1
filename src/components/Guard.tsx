"use client";
import { useState } from "react";
import { Claim } from "./Explain";

const photos = [
  { id: "fox", label: "Fox photo", icon: "🦊", ok: true },
  { id: "wolf", label: "Wolf photo", icon: "🐺", ok: false },
];

export default function Guard() {
  const [pick, setPick] = useState<(typeof photos)[number] | null>(null);
  return (
    <section id="experiment" className="border-t border-rule py-16">
      <h2 className="font-serif text-3xl">Try to fool the matcher</h2>
      <p className="mt-3 max-w-prose text-muted">
        At FlyRank AI I built an API that matches images to articles. It should refuse a look-alike instead of guessing. Your post is about a fox: give it a photo.
      </p>
      <div className="mt-6 flex flex-wrap gap-3">
        {photos.map((p) => (
          <button key={p.id} onClick={() => setPick(p)} aria-pressed={pick?.id === p.id}
            className="cursor-pointer rounded-md border border-rule bg-white px-6 py-4 aria-pressed:border-blue aria-pressed:ring-1 aria-pressed:ring-blue">
            <span className="block text-4xl" aria-hidden>{p.icon}</span>{p.label}
          </button>
        ))}
      </div>
      <p aria-live="polite" className="mt-5 min-h-7 font-mono text-sm">
        {pick && (pick.ok ? "→ Right subject: eligible to match." : "→ no confident match")}
      </p>
      <p className="mt-2 text-xs text-muted">An illustration of the guard&apos;s behaviour. No model runs in your browser.</p>
      <p className="mt-6 max-w-prose">
        On its evaluation set it reached{" "}
        <Claim claim={{ text: "88% top-1 precision", level: "measured", proof: "Labeled set of 16 posts plus 2 no-match cases, over a corpus of 47 images in 5 categories. A small set, so read it as an early result." }} />, with{" "}
        <Claim claim={{ text: "180+ automated tests", level: "stated", proof: "Work done during my Backend AI Engineer internship. The figure comes from my own record of it." }} />{" "}
        on the pipeline.
      </p>
    </section>
  );
}
