"use client";
import { useState } from "react";
import { cases, certificates, me, teaching, timeline, work } from "@/content";
import { Claim, Ctx, Evidence, levels, useEvidence } from "./Explain";
import Guard from "./Guard";

const Ext = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <a href={href} target="_blank" rel="noreferrer">{children} ↗</a>
);

export default function Site() {
  const [on, setOn] = useState(false);
  const [quick, setQuick] = useState(false);
  const [tag, setTag] = useState("All");
  const [claim, setClaim] = useEvidence();
  const tags = ["All", ...new Set(work.map((w) => w.tag))];

  const nav = [
    ["work", "Case studies"],
    ...(quick ? [] : [["experiment", "Experiment"], ["index", "Other work"]]),
    ["timeline", "Timeline"],
    ...(quick ? [] : [["teaching", "Teaching"]]),
    ["contact", "Contact"],
  ];

  const toggle = "cursor-pointer rounded-full border border-ink px-4 py-1.5 text-sm aria-pressed:bg-ink aria-pressed:text-paper";

  return (
    <Ctx.Provider value={{ on, show: setClaim }}>
      <div className={on ? "explain" : ""}>
        <header className="sticky top-0 z-20 border-b border-rule bg-paper">
          <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-2 px-5 py-3">
            <a href="#top" className="font-serif text-xl text-ink">{me.short}</a>
            <div className="flex gap-2">
              <button className={toggle} aria-pressed={quick} onClick={() => setQuick(!quick)}>60-second view</button>
              <button className={toggle} aria-pressed={on} onClick={() => { setOn(!on); setClaim(null); }}>Explain</button>
            </div>
          </div>
          {on && (
            <div className="mx-auto flex max-w-5xl flex-wrap gap-x-5 gap-y-1 px-5 pb-2 font-mono text-xs">
              <span>Tap a highlight:</span>
              {Object.values(levels).map((l) => (
                <span key={l.name} className="flex items-center gap-1.5"><i className="h-2.5 w-2.5 rounded-full" style={{ background: l.dot }} />{l.name}</span>
              ))}
            </div>
          )}
        </header>

        <div id="top" className="mx-auto max-w-5xl px-5 lg:grid lg:grid-cols-[10rem_1fr] lg:gap-14">
          <nav aria-label="Sections" className="hidden lg:block">
            <ul className="sticky top-32 mt-24 space-y-2 border-l border-rule pl-4 font-mono text-xs">
              {nav.map(([id, label]) => <li key={id}><a href={`#${id}`} className="text-muted">{label}</a></li>)}
            </ul>
          </nav>

          <main className="min-w-0">
            <section className={quick ? "py-10" : "py-20 md:py-28"}>
              <p className="font-mono text-sm text-muted">{me.name}</p>
              <h1 className="mt-4 max-w-2xl font-serif text-4xl leading-tight md:text-6xl">{me.line}</h1>
              <p className="mt-6 max-w-prose text-lg text-muted">{me.intro}</p>
              <div className="mt-8 flex flex-wrap items-center gap-5">
                <a href={me.resume} target="_blank" rel="noreferrer" className="rounded-md bg-blue px-5 py-2.5 text-white">Resume</a>
                <a href={`mailto:${me.email}`}>Email me</a>
                {me.links.map((l) => <Ext key={l.label} href={l.href}>{l.label}</Ext>)}
              </div>
              {!on && <p className="mt-10 text-sm text-muted">Don&apos;t take my word for it. Turn on <button onClick={() => setOn(true)} className="cursor-pointer text-blue underline">Explain</button> to see the evidence behind each claim.</p>}
            </section>

            <div id="work" className="scroll-mt-28">
              {cases.map((c, n) => (
                <article key={c.id} className="border-t border-rule py-14">
                  <p className="font-mono text-xs text-muted">Case {n + 1} · {c.kind}</p>
                  <h2 className="mt-2 font-serif text-4xl">{c.name}</h2>
                  <p className="mt-4 max-w-prose text-lg">{c.problem}</p>
                  {!quick && (<><h3 className="mt-6 font-semibold">Approach</h3><p className="max-w-prose text-muted">{c.approach}</p></>)}
                  <h3 className="mt-6 font-semibold">Evidence</h3>
                  <ul className="mt-2 space-y-2 font-serif text-2xl leading-snug">
                    {c.results.map((r) => <li key={r.text}><Claim claim={r} /></li>)}
                  </ul>
                  {c.note && <p className="mt-4 max-w-prose border-l-4 border-[#f0a500] pl-4 text-sm">{c.note}</p>}
                  {!quick && c.broke.length > 0 && (
                    <details className="mt-6 rounded-md border border-rule bg-white">
                      <summary className="cursor-pointer px-4 py-3 font-semibold">What broke ({c.broke.length})</summary>
                      <ul className="space-y-4 border-t border-rule p-4">
                        {c.broke.map((b) => <li key={b.bug}><p>{b.bug}</p><p className="text-sm text-muted">{b.fix}</p></li>)}
                      </ul>
                    </details>
                  )}
                  {c.repo && <p className="mt-5"><Ext href={c.repo}>Repository</Ext></p>}
                </article>
              ))}
            </div>

            {!quick && <Guard />}

            {!quick && (
              <section id="index" className="border-t border-rule py-16">
                <h2 className="font-serif text-3xl">Other work</h2>
                <div className="mt-4 flex flex-wrap gap-2">
                  {tags.map((t) => <button key={t} aria-pressed={tag === t} onClick={() => setTag(t)} className={toggle}>{t}</button>)}
                </div>
                <ul className="mt-6 divide-y divide-rule">
                  {work.filter((w) => tag === "All" || w.tag === tag).map((w) => (
                    <li key={w.name} className="grid gap-1 py-4 md:grid-cols-[13rem_1fr_auto] md:gap-5">
                      <strong>{w.name}</strong>
                      <span className="text-muted">{w.text}</span>
                      <span className="flex gap-3 text-sm">
                        {w.repo && <Ext href={w.repo}>Code</Ext>}
                        {w.demo && <Ext href={w.demo}>Demo</Ext>}
                      </span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            <section id="timeline" className="border-t border-rule py-16">
              <h2 className="font-serif text-3xl">Timeline</h2>
              <ol className="mt-8 border-l border-ink">
                {timeline.slice(0, quick ? 4 : undefined).map((t) => (
                  <li key={t.when + t.where} className="relative pb-7 pl-6">
                    <i className="absolute top-2 -left-[5px] h-2.5 w-2.5 rounded-full bg-ink" />
                    <p className="font-mono text-xs text-muted">{t.when}</p>
                    <p className="font-semibold">{t.what}</p>
                    <p className="text-muted">{t.where}</p>
                  </li>
                ))}
              </ol>
            </section>

            {!quick && (
              <section id="teaching" className="border-t border-rule py-16">
                <h2 className="font-serif text-3xl">Teaching in public</h2>
                <ul className="mt-6 space-y-4">
                  {teaching.map((t) => <li key={t.name}><Ext href={t.href}>{t.name}</Ext><p className="text-muted">{t.text}</p></li>)}
                </ul>
                <h3 className="mt-10 font-semibold">Certificates</h3>
                <p className="max-w-prose text-muted">{certificates.names.join(" · ")}</p>
                <p className="mt-2"><Ext href={certificates.href}>Certificate folder</Ext></p>
              </section>
            )}

            <section id="contact" className="border-t border-rule py-20">
              <h2 className="font-serif text-4xl">Found a weak spot? Tell me.</h2>
              <p className="mt-3 text-muted">I also welcome AI collaborations and research conversations.</p>
              <p className="mt-6 text-lg break-all"><a href={`mailto:${me.email}`}>{me.email}</a></p>
              <p className="mt-10 font-mono text-xs text-muted">{me.name} · Dhaka, Bangladesh</p>
            </section>
          </main>
        </div>
        {on && claim && <Evidence claim={claim} close={() => setClaim(null)} />}
      </div>
    </Ctx.Provider>
  );
}
