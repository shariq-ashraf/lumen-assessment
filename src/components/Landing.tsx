"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { BarChart3, Bell, Check, ChevronDown, Filter, Menu, Plug, Share2, Sparkles, Users, X, Zap } from "lucide-react";
import Reveal from "./Reveal";

const links = [["Features", "#features"], ["How it works", "#how"], ["Pricing", "#pricing"], ["FAQ", "#faq"]];

function Logo() {
  return (<Link href="/" className="flex items-center gap-2 text-lg font-bold text-ink">
    <span className="grid h-8 w-8 place-items-center rounded-lg bg-ink text-sun"><Sparkles size={16} /></span>Lumen</Link>);
}

function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => { const f = () => setScrolled(scrollY > 12); f(); addEventListener("scroll", f); return () => removeEventListener("scroll", f); }, []);
  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition ${scrolled || open ? "bg-paper/90 shadow-sm backdrop-blur" : ""}`}>
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <Logo />
        <ul className="hidden items-center gap-8 text-sm font-medium text-ink/70 md:flex">
          {links.map(([t, h]) => <li key={h}><a href={h} className="transition hover:text-sea">{t}</a></li>)}
        </ul>
        <div className="hidden items-center gap-3 md:flex">
          <Link href="/dashboard" className="btn btn-ghost">Open demo</Link>
          <a href="#pricing" className="btn btn-primary">Start free</a>
        </div>
        <button className="md:hidden" aria-label="Toggle menu" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      </nav>
      {open && <div className="space-y-1 border-t border-ink/10 px-5 pb-5 md:hidden">
        {links.map(([t, h]) => <a key={h} href={h} onClick={() => setOpen(false)} className="block py-2 text-ink">{t}</a>)}
        <Link href="/dashboard" className="btn btn-primary mt-2 w-full">Open demo</Link></div>}
    </header>);
}

function Mockup() {
  const bars = [40, 62, 48, 80, 66, 92, 74];
  return (
    <div className="relative mx-auto mt-16 max-w-4xl [perspective:1400px]">
      <div className="animate-float rounded-2xl border border-ink/10 bg-white p-4 shadow-2xl shadow-ink/20 [transform:rotateX(8deg)] transition hover:[transform:rotateX(0)] duration-700">
        <div className="mb-4 flex gap-1.5">{["bg-red-400", "bg-sun", "bg-emerald-400"].map((c) => <i key={c} className={`h-2.5 w-2.5 rounded-full ${c}`} />)}</div>
        <div className="grid gap-3 sm:grid-cols-3">
          {[["Visitors", "48.2k", "+12%"], ["Signups", "3,104", "+8%"], ["Revenue", "$21.4k", "+19%"]].map(([a, b, c]) => (
            <div key={a} className="rounded-xl bg-paper p-4 text-left"><p className="text-xs text-ink/60">{a}</p><p className="text-2xl font-bold text-ink">{b}</p><p className="text-xs font-semibold text-sea">{c}</p></div>))}
        </div>
        <div className="mt-3 flex h-40 items-end gap-2 rounded-xl bg-paper p-4">
          {bars.map((h, i) => <div key={i} style={{ height: `${h}%` }} className={`flex-1 rounded-t-md ${i === 5 ? "bg-sun" : "bg-sea/70"}`} />)}
        </div>
      </div>
      <div className="absolute -right-2 top-24 hidden rounded-xl border border-sun/40 bg-white p-3 text-left text-sm shadow-xl md:block">
        <p className="font-semibold text-ink">Why did signups jump?</p><p className="text-ink/60">Your pricing page change on Tuesday.</p></div>
    </div>);
}

function Hero() {
  return (
    <section className="relative overflow-hidden px-5 pb-24 pt-36 text-center">
      <div className="pointer-events-none absolute -top-32 left-1/2 h-96 w-[48rem] -translate-x-1/2 rounded-full bg-sun/25 blur-3xl" />
      <div className="relative mx-auto max-w-3xl">
        <h1 className="text-4xl font-extrabold leading-[1.05] tracking-tight text-ink sm:text-6xl">Your dashboard shows what happened. Lumen tells you why.</h1>
        <p className="mx-auto mt-6 max-w-xl text-lg text-ink/70">Connect your data once and get plain-language answers about every spike and dip, with no query language and no analyst queue.</p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <a href="#pricing" className="btn btn-primary px-6 py-3">Start free for 14 days</a>
          <Link href="/dashboard" className="btn btn-ghost px-6 py-3">See the admin demo</Link>
        </div>
      </div>
      <Mockup />
    </section>);
}

const features = [
  [Zap, "Instant answers", "Ask a question in plain English and get a chart and a written explanation in seconds."],
  [Bell, "Smart alerts", "Hear about real changes only. Lumen ignores normal noise."],
  [Filter, "Segments", "Slice by plan, country or campaign without writing a single filter."],
  [Plug, "One-click sources", "Connect Stripe, Postgres, GA4 and 40 more tools in minutes."],
  [Users, "Shared boards", "Give your team one live view, with comments right on the charts."],
  [Share2, "Weekly digests", "A short email summary lands in every inbox on Monday morning."],
] as const;

function Features() {
  return (
    <section id="features" className="mx-auto max-w-6xl px-5 py-24">
      <Reveal><h2 className="max-w-xl text-3xl font-bold tracking-tight text-ink sm:text-4xl">Everything a growing team needs, nothing it has to learn</h2></Reveal>
      <div className="mt-12 grid gap-4 md:grid-cols-3">
        {features.map(([Icon, t, d], i) => (
          <Reveal key={t} delay={i * 60} className={i === 0 ? "md:col-span-2" : ""}>
            <div className={`group h-full rounded-2xl border border-ink/10 p-6 transition duration-300 hover:-translate-y-1 hover:border-sea hover:shadow-lg ${i === 0 ? "bg-ink text-white" : "bg-white"}`}>
              <span className={`grid h-11 w-11 place-items-center rounded-xl transition group-hover:rotate-6 ${i === 0 ? "bg-sun text-ink" : "bg-sea/10 text-sea"}`}><Icon size={20} /></span>
              <h3 className="mt-5 text-lg font-semibold">{t}</h3>
              <p className={`mt-2 text-sm ${i === 0 ? "text-white/70" : "text-ink/65"}`}>{d}</p>
            </div></Reveal>))}
      </div>
    </section>);
}

const steps = [["Connect", "Link your data sources with a few clicks."], ["Ask", "Type what you want to understand."], ["Act", "Share the answer and decide what to do next."]];
function How() {
  return (
    <section id="how" className="bg-ink px-5 py-24 text-white">
      <div className="mx-auto max-w-6xl">
        <Reveal><h2 className="text-3xl font-bold tracking-tight sm:text-4xl">From raw data to a decision in three steps</h2></Reveal>
        <ol className="relative mt-14 grid gap-10 md:grid-cols-3">
          <div className="absolute left-5 top-5 hidden h-px w-[calc(100%-2.5rem)] bg-white/20 md:block" />
          {steps.map(([t, d], i) => (
            <Reveal key={t} delay={i * 120}><li className="relative">
              <span className="relative grid h-10 w-10 place-items-center rounded-full bg-sun font-bold text-ink">{i + 1}</span>
              <h3 className="mt-5 text-xl font-semibold">{t}</h3><p className="mt-2 max-w-xs text-white/70">{d}</p></li></Reveal>))}
        </ol>
      </div>
    </section>);
}

const plans = [
  ["Starter", 0, 0, "For side projects", ["1 data source", "3 boards", "Weekly digest"]],
  ["Team", 29, 24, "For growing teams", ["Unlimited sources", "Unlimited boards", "Smart alerts", "Priority support"]],
  ["Scale", 99, 79, "For larger companies", ["Everything in Team", "SSO and audit log", "Custom data limits", "Dedicated manager"]],
] as const;

function Pricing() {
  const [yearly, setYearly] = useState(true);
  return (
    <section id="pricing" className="mx-auto max-w-6xl px-5 py-24">
      <div className="text-center">
        <Reveal><h2 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">Simple pricing, cancel any time</h2></Reveal>
        <button onClick={() => setYearly(!yearly)} className="mt-6 inline-flex items-center gap-3 text-sm font-medium text-ink" aria-pressed={yearly}>
          Monthly <span className={`relative h-6 w-11 rounded-full transition ${yearly ? "bg-sea" : "bg-ink/30"}`}><i className={`absolute top-1 h-4 w-4 rounded-full bg-white transition-all ${yearly ? "left-6" : "left-1"}`} /></span> Yearly <b className="text-sea">Save 20%</b>
        </button>
      </div>
      <div className="mt-12 grid items-center gap-6 md:grid-cols-3">
        {plans.map(([n, m, y, d, f]) => { const pop = n === "Team"; return (
          <Reveal key={n}><div className={`relative rounded-2xl border p-7 transition duration-300 hover:-translate-y-1 ${pop ? "border-sea bg-white shadow-xl md:scale-105" : "border-ink/10 bg-white"}`}>
            {pop && <span className="absolute -top-3 left-7 rounded-full bg-sun px-3 py-1 text-xs font-bold text-ink">Most popular</span>}
            <h3 className="text-lg font-semibold text-ink">{n}</h3><p className="text-sm text-ink/60">{d}</p>
            <p className="mt-5 text-4xl font-extrabold text-ink">${yearly ? y : m}<span className="text-sm font-medium text-ink/50"> /month</span></p>
            <ul className="mt-6 space-y-3 text-sm text-ink/80">{f.map((x) => <li key={x} className="flex gap-2"><Check size={16} className="mt-0.5 text-sea" />{x}</li>)}</ul>
            <a href="#" className={`btn mt-8 w-full ${pop ? "btn-primary" : "btn-ghost"}`}>{m === 0 ? "Start free" : "Choose " + n}</a>
          </div></Reveal>); })}
      </div>
    </section>);
}

const quotes = [
  ["Priya Nair", "Head of Growth, Fieldnote", "We stopped waiting on the data team. I ask Lumen on Monday and walk into the meeting with an answer."],
  ["Marcus Bell", "Founder, Tilework", "The alerts are the first I have not muted. Each one has been a real problem."],
  ["Ana Souza", "COO, Kitebird", "Setup took one afternoon. Our weekly review went from an hour to fifteen minutes."],
];
function Testimonials() {
  return (
    <section className="bg-white px-5 py-24">
      <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-3">
        {quotes.map(([n, r, q], i) => (
          <Reveal key={n} delay={i * 100}><figure className={`h-full rounded-2xl p-6 ${i === 1 ? "bg-sea text-white md:mt-8" : "bg-paper text-ink"}`}>
            <blockquote className="text-lg leading-snug">“{q}”</blockquote>
            <figcaption className="mt-6 flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-sun font-bold text-ink">{n[0]}</span>
              <span className="text-sm"><b className="block">{n}</b><span className="opacity-70">{r}</span></span></figcaption></figure></Reveal>))}
      </div>
    </section>);
}

const faqs = [
  ["Do I need technical skills?", "No. If you can write a message, you can ask Lumen a question."],
  ["Which data sources work with Lumen?", "Stripe, Postgres, MySQL, GA4, HubSpot and more than 40 others."],
  ["Is my data secure?", "Data is encrypted in transit and at rest, and we never train models on it."],
  ["Can I cancel at any time?", "Yes. Cancel from settings and you keep access until the period ends."],
];
function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="mx-auto max-w-3xl px-5 py-24">
      <h2 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">Questions, answered</h2>
      <div className="mt-10 divide-y divide-ink/10 border-y border-ink/10">
        {faqs.map(([q, a], i) => (
          <div key={q}>
            <button className="flex w-full items-center justify-between py-5 text-left font-semibold text-ink" aria-expanded={open === i} onClick={() => setOpen(open === i ? null : i)}>
              {q}<ChevronDown className={`transition-transform ${open === i ? "rotate-180" : ""}`} /></button>
            <div className={`grid transition-all duration-300 ${open === i ? "grid-rows-[1fr] pb-5" : "grid-rows-[0fr]"}`}><p className="overflow-hidden text-ink/70">{a}</p></div>
          </div>))}
      </div>
    </section>);
}

function Footer() {
  const cols = [["Product", ["Features", "Pricing", "Changelog"]], ["Company", ["About", "Careers", "Contact"]], ["Legal", ["Privacy", "Terms", "Security"]]];
  return (
    <footer className="bg-ink px-5 py-16 text-white/70">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[1.5fr_repeat(3,1fr)]">
        <div><span className="text-lg font-bold text-white">Lumen</span><p className="mt-3 max-w-xs text-sm">Analytics that explains itself.</p>
          <form onSubmit={(e) => e.preventDefault()} className="mt-5 flex gap-2"><input type="email" required placeholder="you@company.com" aria-label="Email" className="input !bg-white/10 !text-white !border-white/20" /><button className="btn bg-sun text-ink hover:bg-white">Subscribe</button></form></div>
        {cols.map(([t, ls]) => (<div key={t as string}><h4 className="font-semibold text-white">{t}</h4><ul className="mt-3 space-y-2 text-sm">{(ls as string[]).map((l) => <li key={l}><a href="#" className="transition hover:text-sun">{l}</a></li>)}</ul></div>))}
      </div>
      <p className="mx-auto mt-12 max-w-6xl border-t border-white/10 pt-6 text-sm">© 2026 Lumen Labs. All rights reserved.</p>
    </footer>);
}

export default function Landing() {
  return (<main className="bg-paper"><Navbar /><Hero /><Features /><How /><Pricing /><Testimonials /><FAQ /><Footer /></main>);
}
