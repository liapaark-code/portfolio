import Image from "next/image";
import Link from "next/link";
import Footer from "../components/Footer";
import CoverVideo from "../components/CoverVideo";
import ProgressRail, { type RailSection } from "../components/ProgressRail";
import BeforeAfter from "./BeforeAfter";
import AuditExhibit from "./AuditExhibit";
import LiveDemo from "./LiveDemo";

const RAIL: RailSection[] = [
  {
    id: "overview",
    label: "The Brief",
    subs: [
      { id: "outcome", label: "Outcome" },
      { id: "problem", label: "The problem" },
      { id: "process", label: "Iterations" },
    ],
  },
  {
    id: "homepage",
    label: "Homepage",
    subs: [
      { id: "h-answer", label: "Show the answer" },
      { id: "h-metaphor", label: "Audit the message" },
      { id: "h-story", label: "Argue, don't state" },
      { id: "h-connectors", label: "Surface the moat" },
      { id: "h-connect", label: "Connect it once" },
      { id: "h-act", label: "Show the leash" },
    ],
  },
  {
    id: "intelligence",
    label: "Intelligence Page",
    subs: [
      { id: "i-header", label: "Tool, not landing page" },
      { id: "i-card", label: "Card anatomy" },
      { id: "i-craft", label: "Craft as arithmetic" },
    ],
  },
  { id: "decisions", label: "Design decisions" },
  { id: "reflection", label: "Reflection" },
];

/** Brand-blue keyword highlight - used sparingly for the words that carry the argument. */
function Hl({ children }: { children: React.ReactNode }) {
  return <span className="bg-[#e8edff] text-[#1D4ED8] font-medium px-1 rounded">{children}</span>;
}

/** Minimal browser chrome around desktop screenshots - the case study is about a website, so the frame says so. */
function BrowserFrame({ label, children }: { label?: string; children: React.ReactNode }) {
  return (
    <div className="rounded-[1.1rem] overflow-hidden border border-gray-200 bg-[#0b0d13] shadow-[0_18px_44px_-28px_rgba(15,20,40,0.45)]">
      <div className="flex items-center gap-1.5 px-4 py-2.5 bg-[#0e1017] border-b border-[#1b1f2c]">
        <span className="w-2.5 h-2.5 rounded-full bg-[#3a3f4e]" />
        <span className="w-2.5 h-2.5 rounded-full bg-[#3a3f4e]" />
        <span className="w-2.5 h-2.5 rounded-full bg-[#3a3f4e]" />
        {label && <span className="ml-3 font-mono text-[10px] tracking-wide text-[#8b93a7] bg-[#151826] border border-[#232838] rounded-md px-2.5 py-0.5">{label}</span>}
      </div>
      {children}
    </div>
  );
}

export default function KaynoLabsCaseStudy() {
  return (
    <div className="min-h-screen bg-white font-[family-name:var(--font-clother)]">

      <main>

        {/* ── BACK ── */}
        <div className="max-w-5xl mx-auto px-4 sm:px-8 pt-10">
          <Link
            href="/?tab=work"
            className="group inline-flex items-center gap-2 rounded-full border border-[#c3d0ff] bg-[#eef2ff] hover:bg-[#e0e8ff] px-4 py-2 text-sm font-semibold text-[#1D4ED8] transition-colors"
          >
            <span className="text-base leading-none transition-transform duration-200 group-hover:-translate-x-0.5">←</span>
            back
          </Link>
        </div>

        {/* ── TITLE + METADATA ── */}
        <section className="max-w-5xl mx-auto px-4 sm:px-8 pt-20 sm:pt-28 pb-8">
          <h1 className="text-2xl sm:text-4xl font-semibold tracking-tight text-black leading-tight mb-4 [text-wrap:balance]">
            Building trust in an AI product through clearer communication and thoughtful design
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 pt-8">
            <div>
              <p className="text-xs text-gray-400 mb-1">Timeline</p>
              <p className="text-sm text-black leading-relaxed">June &ndash; July 2026</p>
              <p className="text-sm text-gray-400 italic">Summer Internship</p>
            </div>
            <div>
              <p className="text-xs text-gray-400 mb-1">Context</p>
              <p className="text-sm text-black font-medium">Kayno Labs</p>
              <p className="text-sm text-gray-400 italic">via Skandalaris Design Agency</p>
            </div>
            <div>
              <p className="text-xs text-gray-400 mb-1">Team</p>
              <p className="text-sm text-black">Lead Product Designer</p>
              <p className="text-sm text-gray-400 italic">Kaynolabs founder · Engineering team</p>
            </div>
            <div>
              <p className="text-xs text-gray-400 mb-1">Tools</p>
              <p className="text-sm text-black">Figma, Claude Code, HTML/CSS/JS</p>
              <p className="text-xs text-gray-400 mt-3 mb-1">Skills</p>
              <p className="text-sm text-black">Web design, copy strategy, competitive audit, prototyping</p>
            </div>
          </div>
        </section>


        {/* ── TL;DR ── */}
        <section className="max-w-5xl mx-auto px-4 sm:px-8 pt-10 pb-8">
          <div className="rounded-2xl px-6 py-5 sm:px-8 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6" style={{ background: "var(--card-blue)", border: "1px solid rgba(195, 208, 255, 0.4)" }}>
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#1D4ED8] shrink-0">TL;DR</span>
            <p className="text-[15px] text-gray-700 leading-relaxed">
              Redesigned Douglass&rsquo;s homepage and Intelligence page with Kayno&rsquo;s founder and engineer,
              through weekly feedback and iterations: <strong className="text-black">easier to understand,
              integrations brought forward, and insights backed by real sources.</strong>
            </p>
          </div>
        </section>

        {/* ── HERO - looping cover animation ── */}
        <section className="max-w-5xl mx-auto px-4 sm:px-8 pb-0 border-t border-gray-200 pt-8">
          <div className="w-full aspect-[16/10] rounded-2xl overflow-hidden bg-[#07080c]">
            <CoverVideo
              src="/videos/kaynolabs-cover.mp4"
              poster="/images/kaynolabs/cover-poster.webp"
              label="Douglass homepage in a browser window, with the answer card, agent draft, and connector pills floating around it"
              className="w-full h-full object-cover"
            />
          </div>
        </section>

        {/* ── THE BRIEF ── */}
        <section id="overview" className="max-w-5xl mx-auto px-4 sm:px-8 py-24 border-t border-gray-100 mt-6 scroll-mt-24">
          <div className="rounded-[2rem] px-8 py-12 sm:px-14 sm:py-14 text-center" style={{ background: "var(--card-blue)", border: "1px solid var(--card-blue-border)" }}>
            <p className="text-[11px] uppercase tracking-[0.14em] font-medium text-[#1D4ED8] mb-5">The Brief</p>
            <h2 className="text-2xl sm:text-3xl font-semibold text-black leading-snug [text-wrap:balance]">
              How might we help B2B buyers{" "}
              <span className="hl-hover">trust an AI with their company&rsquo;s most sensitive data<span className="hl-tip">it reads your CRM, email, and files</span></span>{" "}
              within the{" "}
              <span className="hl-hover">first moments<span className="hl-tip">before they bounce</span></span> of landing on the product
              page, before{" "}
              <span className="hl-hover">social proof<span className="hl-tip">pre-launch: zero logos or testimonials</span></span>{" "}
              exists?
            </h2>
            <p className="text-[15px] text-gray-600 leading-relaxed mt-6">
              Kayno Labs was preparing to launch <strong className="text-black">Douglass</strong>, an AI product that
              connects a company&rsquo;s tools and answers questions using its data. I was responsible for redesigning
              the homepage and designing the Intelligence page.
            </p>
          </div>
        </section>

        {/* ── Outcome onward (NDA gate removed) ── */}
        <ProgressRail sections={RAIL} />

        {/* ── OUTCOME ── */}
        <section id="outcome" className="max-w-5xl mx-auto px-4 sm:px-8 py-24 border-t border-gray-100 scroll-mt-24">
          <p className="text-[11px] uppercase tracking-[0.14em] font-medium text-[#1D4ED8] mb-4">Outcome</p>
          <h2 className="text-2xl font-semibold text-black mb-4">A clearer message and a more transparent product experience</h2>
          <p className="text-[15px] text-gray-600 leading-relaxed max-w-xl mb-10">
            I started by auditing the existing site, finding where the messaging repeated itself or hid important
            information. The redesign made the product&rsquo;s capabilities more tangible and its value clearer.
          </p>

          <div className="flex flex-col sm:flex-row items-start divide-y sm:divide-y-0 sm:divide-x divide-gray-200">
            {[
              { stat: "0 → 1", label: "Sourced answers above the fold", sub: "The differentiator, previously never rendered" },
              { stat: "−56%", label: "Homepage copy", sub: "870 → 380 words, same page length" },
              { stat: "24", label: "Integrations made visible", sub: "From one FAQ sentence to a dedicated section" },
            ].map((item) => (
              <div key={item.stat} className="flex-1 py-6 sm:py-0 sm:px-10 first:pt-0 sm:first:pt-0 first:pl-0 last:pb-0 sm:last:pb-0">
                <p className="text-5xl font-bold text-[#1D4ED8] mb-3">{item.stat}</p>
                <p className="text-base font-semibold text-black mb-1">{item.label}</p>
                <p className="text-sm text-gray-400">{item.sub}</p>
              </div>
            ))}
          </div>
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-gray-400 mt-10">
            instrumented for launch · demo CTR · scroll depth to connectors · ask-bar engagement
          </p>
        </section>

        {/* ── THE PROBLEM ── */}
        <section id="problem" className="max-w-5xl mx-auto px-4 sm:px-8 py-24 border-t border-gray-100 scroll-mt-24">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-16 mb-12">
            <div>
              <p className="text-[11px] uppercase tracking-[0.14em] font-medium text-[#1D4ED8] mb-4">The Problem</p>
              <h2 className="text-2xl font-semibold text-black leading-snug">
                The original website didn&rsquo;t clearly communicate what Douglass could do
              </h2>
            </div>
            <div className="flex flex-col items-start pt-8 gap-6">
              <p className="text-[15px] text-gray-600 leading-relaxed">
                The homepage called Douglass a <Hl>decision-making partner</Hl> but never showed an example of what
                it could deliver. Abstract visuals and an empty search bar left visitors unsure how the AI worked or
                what made it different.
              </p>
              <p className="text-[15px] text-gray-600 leading-relaxed">
                The messaging also repeated the same ideas across sections, while key details about integrations and
                capabilities were hard to find, which made the whole page{" "}
                <strong className="text-black">harder to follow</strong>.
              </p>
            </div>
          </div>

          <BrowserFrame label="kaynolabs.ai (before)">
            <CoverVideo
              src="/videos/kayno-homepage-before.mp4"
              poster="/images/kaynolabs/before-loop-poster.webp"
              label="Screen recording: scrolling the original kaynolabs.ai homepage, top to bottom"
              className="w-full h-auto"
            />
          </BrowserFrame>

          {/* Six metaphors - typographic evidence */}
          <div className="mt-12 rounded-2xl border border-gray-200 px-8 py-10 sm:px-12">
            <p className="text-[11px] uppercase tracking-[0.14em] font-medium text-gray-400 mb-6">Exhibit: six ways the old page said the same thing</p>
            <div className="space-y-3">
              {[
                { text: "“…in one brain you can just ask.”", kept: true },
                { text: "“…builds a living model of how your business operates.”", kept: false },
                { text: "“…slowly builds a memory of how your company runs.”", kept: false },
                { text: "“…become a shared memory Douglass can draw on.”", kept: false },
                { text: "“Douglass builds a private model of your business.”", kept: false },
                { text: "“The one place your company remembers everything.”", kept: false },
              ].map((m) => (
                <p key={m.text} className={`text-base sm:text-lg leading-snug ${m.kept ? "font-semibold text-[#1D4ED8]" : "text-gray-300 line-through decoration-gray-300"}`}>
                  {m.text}
                  {m.kept && <span className="ml-3 align-middle text-[10px] uppercase tracking-[0.14em] font-medium bg-[#e8edff] rounded-full px-2.5 py-1 no-underline">kept</span>}
                </p>
              ))}
            </div>
            <p className="text-xs text-gray-400 mt-6">One claim survived. Every section below exists to prove it.</p>
          </div>
        </section>

        {/* ── PROCESS: ITERATIONS ── */}
        <section id="process" className="max-w-5xl mx-auto px-4 sm:px-8 py-24 border-t border-gray-100 scroll-mt-24">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-16 gap-y-6 mb-10">
            <div>
              <p className="text-[11px] uppercase tracking-[0.14em] font-medium text-[#1D4ED8] mb-2">Process</p>
              <h2 className="text-xl sm:text-2xl font-semibold text-black leading-snug [text-wrap:balance]">Four iterations shaped by research, feedback, and collaboration</h2>
            </div>
            <div className="space-y-4">
              <p className="text-[15px] text-gray-600 leading-relaxed">
                I approached the redesign through several iterations rather than trying to solve everything in one
                pass. I reviewed each version with Kayno&rsquo;s founder and worked with the engineer to keep the
                designs shippable. <Hl>I also kept revisiting my own work, looking for places to simplify or
                communicate more clearly.</Hl>
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { tag: "v1 · audited", title: "The live site", points: ["Three findings, annotated above", "Rebuild, not patch: the message was the problem"] },
              { tag: "v2 · rebuilt", title: "First redesign", points: ["Cohesive dark system, still no answer shown", "My own teardown became the direction doc"] },
              { tag: "v3 · audited again", title: "The copy audit", points: ["870 words counted, more than the clearest sites I found", "Audience grid cut; integrations took its slot"] },
              { tag: "v4 · shipped", title: "The page above", points: ["380 words, sources on every claim", "Wrote the engineering handoff"] },
            ].map((v, i) => (
              <div key={v.tag} className={`rounded-2xl p-6 border ${i === 3 ? "border-[#2ce5a2] bg-[#f2fdf8]" : "border-gray-200 bg-white"}`}>
                <p className={`font-mono text-[11px] uppercase tracking-[0.14em] mb-3 ${i === 3 ? "text-[#0ea77a]" : "text-gray-400"}`}>{v.tag}</p>
                <p className="text-sm font-semibold text-black mb-2">{v.title}</p>
                <ul className="space-y-1.5">
                  {v.points.map((p) => (
                    <li key={p} className="flex gap-2 text-sm text-gray-600 leading-relaxed">
                      <span className={`shrink-0 font-semibold ${i === 3 ? "text-[#0ea77a]" : "text-gray-500"}`}>·</span>
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* ── HOMEPAGE ── */}
        <section id="homepage" className="max-w-5xl mx-auto px-4 sm:px-8 py-24 border-t border-gray-100 scroll-mt-24">
          <div className="rounded-[2rem] px-8 py-12 sm:px-14 sm:py-14 text-center mb-16" style={{ background: "var(--card-blue)", border: "1px solid var(--card-blue-border)" }}>
            <p className="text-[11px] uppercase tracking-[0.14em] font-medium text-[#1D4ED8] mb-5">The Homepage</p>
            <h2 className="text-2xl sm:text-3xl font-semibold text-black leading-snug [text-wrap:balance]">
              Six design changes that made the product easier to understand
            </h2>
          </div>

          {/* Row 1 - Show the answer */}
          <div id="h-answer" className="mb-32 scroll-mt-24">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-16 gap-y-6 mb-10">
              <div>
                <p className="text-[11px] uppercase tracking-[0.14em] font-medium text-[#4d7a52] mb-2">Show, don&rsquo;t just describe</p>
                <h3 className="text-xl sm:text-2xl font-semibold text-black leading-snug [text-wrap:balance]">Showing the product instead of just describing it</h3>
              </div>
              <div className="space-y-4">
                <p className="text-[15px] text-gray-600 leading-relaxed">
                  The original hero had an empty search bar but didn&rsquo;t show what Douglass could actually do. I
                  rebuilt it around an <Hl>example AI answer</Hl>, with the business insight, its sources, and a
                  confidence indicator.
                </p>
                <p className="text-[15px] text-gray-600 leading-relaxed">
                  This gave visitors an immediate understanding of what interacting with Douglass could look like.
                </p>
              </div>
            </div>
            <BeforeAfter
              url="kaynolabs.ai"
              before={{ src: "/images/kaynolabs/before-hero2.webp", alt: "Before: the original kaynolabs.ai hero with a vague tagline and an empty ask bar", width: 3022, height: 1526 }}
              after={{ src: "/images/kaynolabs/hero-loop-poster.webp", alt: "After: the live hero with sources, agent draft, and the one-brain claim in motion", width: 3024, height: 1498, video: "/videos/kayno-hero.mp4" }}
            />
          </div>

          {/* Row 2 - Audit the message */}
          <div id="h-metaphor" className="mb-32 scroll-mt-24">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-16 gap-y-6 mb-10">
              <div>
                <p className="text-[11px] uppercase tracking-[0.14em] font-medium text-[#4d7a52] mb-2">Audit, then design</p>
                <h3 className="text-xl sm:text-2xl font-semibold text-black leading-snug [text-wrap:balance]">Simplifying the messaging through an audit</h3>
              </div>
              <div className="space-y-4">
                <p className="text-[15px] text-gray-600 leading-relaxed">
                  The site described Douglass in several different ways, so its main value was hard to pin down. Before
                  redesigning anything, I <Hl>audited the copy</Hl> and looked at two competitor sites to see how they
                  communicated their products.
                </p>
                <p className="text-[15px] text-gray-600 leading-relaxed">
                  This helped me identify repetitive messaging and prioritize the information that mattered most.
                </p>
              </div>
            </div>
            <AuditExhibit />

            <div className="rounded-2xl p-8 mt-6" style={{ background: "var(--card-blue)", border: "1px solid rgba(195, 208, 255, 0.4)" }}>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-gray-400 mb-6">the audit, step by step</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-8">
                {[
                  { num: "01", title: "Count everything", points: ["870 words, 9 headlines, 6 theses", "Tool logos appearing 5 times", "The message problem, quantified"] },
                  { num: "02", title: "Benchmark the clearest", points: ["Clearest site: ~180 words, one thesis", "Second site: ~420 words, proof-dense", "Studied the mechanics"] },
                  { num: "03", title: "Convert to rules", points: ["12 numbered directives", "One metaphor, four-color budget", "Mono voice, figure furniture"] },
                  { num: "04", title: "Sweep and verify", points: ["6 metaphors → 1, 9 H2s → 6", "4 repeated promises → 1", "Recounted to confirm"] },
                ].map((step) => (
                  <div key={step.num}>
                    <p className="font-mono text-sm font-semibold text-[#1D4ED8] mb-2">{step.num}</p>
                    <p className="text-sm font-semibold text-black mb-2">{step.title}</p>
                    <ul className="space-y-1.5">
                      {step.points.map((pt) => (
                        <li key={pt} className="flex gap-2 text-sm text-gray-600 leading-relaxed">
                          <span className="shrink-0 font-semibold text-gray-500">·</span>
                          {pt}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Row 3 - Argue, don't state */}
          <div id="h-story" className="mb-32 scroll-mt-24">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-16 gap-y-6 mb-10">
              <div>
                <p className="text-[11px] uppercase tracking-[0.14em] font-medium text-[#4d7a52] mb-2">Make it visual</p>
                <h3 className="text-xl sm:text-2xl font-semibold text-black leading-snug [text-wrap:balance]">Making the problem easier to understand visually</h3>
              </div>
              <div className="space-y-4">
                <p className="text-[15px] text-gray-600 leading-relaxed">
                  I rebuilt the problem section as a <Hl>scroll-based interaction</Hl>. Instead of explaining that
                  business data is scattered across tools, the animation shows those tools connecting to one central
                  system.
                </p>
                <p className="text-[15px] text-gray-600 leading-relaxed">
                  It makes the product&rsquo;s value easier to grasp without extra paragraphs of copy.
                </p>
              </div>
            </div>
            <div className="rounded-[1.1rem] overflow-hidden border border-gray-200 shadow-[0_18px_44px_-28px_rgba(15,20,40,0.45)]">
              <CoverVideo
                src="/videos/kayno-story.mp4"
                poster="/images/kaynolabs/story-loop-poster.webp"
                label="Screen recording: the pinned problem section playing its three beats as the page scrolls"
                className="w-full h-auto"
              />
            </div>
          </div>

          {/* Row 4 - Surface the moat */}
          <div id="h-connectors" className="mb-32 scroll-mt-24">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-16 gap-y-6 mb-10">
              <div>
                <p className="text-[11px] uppercase tracking-[0.14em] font-medium text-[#4d7a52] mb-2">Surface the moat</p>
                <h3 className="text-xl sm:text-2xl font-semibold text-black leading-snug [text-wrap:balance]">Bringing integrations forward</h3>
              </div>
              <div className="space-y-4">
                <p className="text-[15px] text-gray-600 leading-relaxed">
                  Integrations were buried in an FAQ, even though they&rsquo;re a key consideration for buyers. I
                  brought <Hl>24 of them into a dedicated section</Hl>, organized across four categories.
                </p>
                <p className="text-[15px] text-gray-600 leading-relaxed">
                  I also made it clear that Douglass is read-only by default, so people know how it handles their data.
                </p>
              </div>
            </div>
            <div className="rounded-[1.1rem] overflow-hidden border border-gray-200 shadow-[0_18px_44px_-28px_rgba(15,20,40,0.45)]">
              <CoverVideo
                src="/videos/kayno-connectors.mp4"
                poster="/images/kaynolabs/connectors-loop-poster.webp"
                label="Screen recording: the Connectors section, 24 real tool tiles across four categories"
                className="w-full h-auto"
              />
            </div>
          </div>

          {/* Row 5 - Connect it once */}
          <div id="h-connect" className="mb-32 scroll-mt-24">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-16 gap-y-6 mb-10">
              <div>
                <p className="text-[11px] uppercase tracking-[0.14em] font-medium text-[#4d7a52] mb-2">Connect it once</p>
                <h3 className="text-xl sm:text-2xl font-semibold text-black leading-snug [text-wrap:balance]">Connecting features into one experience</h3>
              </div>
              <div className="space-y-4">
                <p className="text-[15px] text-gray-600 leading-relaxed">
                  The original feature section showed capabilities as separate cards, with no sense of how they fit
                  together. I reworked it into <Hl>three steps</Hl>: connect your tools, let Douglass learn your
                  business, and ask questions in plain English.
                </p>
                <p className="text-[15px] text-gray-600 leading-relaxed">
                  This helped explain the product experience from setup to the final answer.
                </p>
              </div>
            </div>
            <BeforeAfter
              url="kaynolabs.ai"
              fit="contain"
              before={{ src: "/images/kaynolabs/connect-before-poster.webp", alt: "Before: a generic feature grid and a logo marquee", width: 3024, height: 1490, video: "/videos/kayno-connect-before.mp4" }}
              after={{ src: "/images/kaynolabs/connect-after-poster.webp", alt: "After: the three-step how-it-works: connect your tools, it learns your world, ask in plain English", width: 3024, height: 1244, video: "/videos/kayno-connect-after.mp4" }}
            />
          </div>

          {/* Row 6 - Show the leash */}
          <div id="h-act" className="scroll-mt-24">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-16 gap-y-6 mb-10">
              <div>
                <p className="text-[11px] uppercase tracking-[0.14em] font-medium text-[#4d7a52] mb-2">Show the leash</p>
                <h3 className="text-xl sm:text-2xl font-semibold text-black leading-snug [text-wrap:balance]">Communicating user control over AI agents</h3>
              </div>
              <div className="space-y-4">
                <p className="text-[15px] text-gray-600 leading-relaxed">
                  Agents raise real questions about control, especially when they can draft emails from your data. I
                  designed this section to show the user stays in charge, with the line:{" "}
                  <Hl>&ldquo;Nothing goes out without you.&rdquo;</Hl>
                </p>
                <p className="text-[15px] text-gray-600 leading-relaxed">
                  The accompanying animation shows a drafted Monday update waiting for user review before anything is sent.
                </p>
              </div>
            </div>
            <LiveDemo
              src="/demos/douglass-homepage-v4.html#act"
              label="kaynolabs.ai · #then-douglass-acts"
              caption="live section · the draft assembles in real time, and the whole shipped page is scrollable from here"
              viewHeight={820}
            />
          </div>
        </section>

        {/* ── INTELLIGENCE - mint-washed band to mark the product chapter ── */}
        <div className="bg-[#2ce5a2]/[0.05] border-y border-[#2ce5a2]/20">
          <section id="intelligence" className="max-w-5xl mx-auto px-4 sm:px-8 py-24 scroll-mt-24">
          <div className="rounded-[2rem] px-8 py-12 sm:px-14 sm:py-14 text-center mb-16" style={{ background: "var(--card-blue)", border: "1px solid var(--card-blue-border)" }}>
            <p className="text-[11px] uppercase tracking-[0.14em] font-medium text-[#1D4ED8] mb-5">The Intelligence Page</p>
            <h2 className="text-2xl sm:text-3xl font-semibold text-black leading-snug [text-wrap:balance]">
              Bringing the same clarity and consistency into the product
            </h2>
            <p className="text-[15px] text-gray-600 leading-relaxed mt-6">
              The Intelligence page had a different goal from the homepage. It needed to feel like a working product,
              not another landing page, while <strong className="text-black">making each insight easy to read and judge.</strong>
            </p>
          </div>

          {/* Row 6 - Tool, not landing page */}
          <div id="i-header" className="mb-32 scroll-mt-24">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-16 gap-y-6 mb-10">
              <div>
                <p className="text-[11px] uppercase tracking-[0.14em] font-medium text-[#4d7a52] mb-2">Tool, not landing page</p>
                <h3 className="text-xl sm:text-2xl font-semibold text-black leading-snug [text-wrap:balance]">Designing a more functional header</h3>
              </div>
              <div className="space-y-4">
                <p className="text-[15px] text-gray-600 leading-relaxed">
                  My earlier version opened with a large centered intro before any insights. I made it a{" "}
                  <Hl>compact, left-aligned header</Hl> that leads straight into the day&rsquo;s insights and the ask bar.
                </p>
                <p className="text-[15px] text-gray-600 leading-relaxed">
                  That let users reach useful information without scrolling past an intro first.
                </p>
              </div>
            </div>
            <LiveDemo
              src="/demos/douglass-intelligence-v4.html"
              label="app.kaynolabs.ai/intelligence"
              caption="live surface · ask, save, dismiss, and pin real insights in the working prototype"
              viewHeight={950}
            />
          </div>

          {/* Row 7 - Card anatomy */}
          <div id="i-card" className="mb-32 scroll-mt-24">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-16 gap-y-6 mb-10">
              <div>
                <p className="text-[11px] uppercase tracking-[0.14em] font-medium text-[#4d7a52] mb-2">Judge without expanding</p>
                <h3 className="text-xl sm:text-2xl font-semibold text-black leading-snug [text-wrap:balance]">Creating a consistent insight card structure</h3>
              </div>
              <div className="space-y-4">
                <p className="text-[15px] text-gray-600 leading-relaxed">
                  I gave every card the <Hl>same structure</Hl>: category, timestamp, headline, short description,
                  sources, and a confidence indicator, with options to save, dismiss, or follow up.
                </p>
                <p className="text-[15px] text-gray-600 leading-relaxed">
                  I simplified the confidence indicator from a large dashboard ring to a small dot and label, so it
                  stayed readable without competing with the insight.
                </p>
              </div>
            </div>
            <div className="max-w-3xl mx-auto flex flex-col gap-5">
              <div className="rounded-2xl overflow-hidden border border-gray-200 shadow-[0_18px_44px_-28px_rgba(15,20,40,0.45)]">
                <Image src="/images/kaynolabs/insight-day.webp" alt="Insight of the day card: a headline with the number in it, Slack and Notion source chips, a high-confidence marker, and an open-deep-dive action" width={1458} height={402} className="w-full h-auto" />
              </div>
              <div className="rounded-2xl overflow-hidden border border-gray-200 shadow-[0_18px_44px_-28px_rgba(15,20,40,0.45)]">
                <Image src="/images/kaynolabs/insight-card-amber.webp" alt="The needs-attention state: amber category chip, quiet-accounts headline, medium-confidence dot" width={714} height={190} className="w-full h-auto" />
              </div>
              <p className="text-xs text-gray-400 text-center">Top: the canonical card. Bottom: amber, reserved for &ldquo;needs attention,&rdquo; and nothing else.</p>
            </div>
          </div>

          {/* Row 8 - Craft as arithmetic */}
          <div id="i-craft" className="scroll-mt-24">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-16 gap-y-6 mb-10">
              <div>
                <p className="text-[11px] uppercase tracking-[0.14em] font-medium text-[#4d7a52] mb-2">Budget every treatment</p>
                <h3 className="text-xl sm:text-2xl font-semibold text-black leading-snug [text-wrap:balance]">Simplifying the visual system</h3>
              </div>
              <div className="space-y-4">
                <p className="text-[15px] text-gray-600 leading-relaxed">
                  In the refinement pass, I cut the type system from <Hl>15 sizes to 6</Hl> and limited glow effects
                  and gradients. I wanted each visual treatment to carry meaning instead of decoration: glow means{" "}
                  <em>unread</em>, amber means <em>attention</em>.
                </p>
                <p className="text-[15px] text-gray-600 leading-relaxed">
                  These changes also made the design system easier to maintain and apply consistently.
                </p>
              </div>
            </div>
            <div className="rounded-2xl p-8 sm:p-10" style={{ background: "var(--card-blue)", border: "1px solid var(--card-blue-border)" }}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-14 gap-y-8 items-center">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-gray-400 mb-4">the budgets</p>
                  <div className="space-y-3">
                    {[
                      ["font sizes", "15", "6-step ramp"],
                      ["glow effects", "6", "2 (unread · empty state)"],
                      ["meanings of amber", "4", "1 (attention)"],
                      ["spacing values", "13, 15, 18, 22, 26…", "8-pt scale"],
                      ["confidence viz", "20px conic ring", "7px micro-dot"],
                    ].map(([label, before, after]) => (
                      <div key={label} className="flex items-center justify-between gap-4 text-sm border-b border-[#d0daff]/60 pb-3">
                        <span className="text-gray-600">{label}</span>
                        <span className="font-mono text-right shrink-0"><span className="text-gray-400 line-through mr-2">{before}</span><span className="text-[#1D4ED8] font-semibold">{after}</span></span>
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <div className="rounded-xl overflow-hidden border border-[#d0daff]">
                    <Image src="/images/kaynolabs/digest.webp" alt="The weekly digest card: the week's canonical numbers: +18% repeat revenue, 3 quiet accounts, $4,200 overdue, 4.4% newsletter CTR" width={714} height={235} className="w-full h-auto" />
                  </div>
                  <p className="text-xs text-gray-400 text-center mt-3">Same numbers everywhere: the digest re-uses the homepage&rsquo;s canonical figures.</p>
                </div>
              </div>
            </div>
          </div>
          </section>
        </div>

        {/* ── DESIGN DECISIONS ── */}
        <section id="decisions" className="max-w-5xl mx-auto px-4 sm:px-8 py-24 border-t border-gray-100 scroll-mt-24">
          <p className="text-[11px] uppercase tracking-[0.14em] font-medium text-[#1D4ED8] mb-4">Design Decisions</p>
          <h2 className="text-2xl font-semibold text-black mb-14">Reviewing my own work before sharing it</h2>

          {/* Decision 1 - benchmark audit */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-12 items-center mb-20">
            <div>
              <h3 className="text-xl sm:text-2xl font-semibold text-black mb-4">Reviewing my second version like an outsider</h3>
              <p className="text-[15px] text-gray-600 leading-relaxed">
                Before sharing my work, I reviewed it myself. I studied <Hl>two of the clearest sites</Hl> I could
                find, turned what I learned into a set of specific directives, and used those to guide the redesign.
                Studying strong examples closely helped me make more confident decisions, even without years of
                experience.
              </p>
            </div>
            <div className="rounded-2xl p-8" style={{ background: "var(--card-blue)", border: "1px solid var(--card-blue-border)" }}>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-gray-400 mb-4">the audit that started it</p>
              <div className="space-y-3">
                {[
                  ["Douglass v3", "870 words", "6 theses, 0 proof"],
                  ["Clearest site", "~180 words", "1 thesis"],
                  ["Second site", "~420 words", "proof-dense"],
                ].map(([site, words, note]) => (
                  <div key={site} className="flex items-center justify-between gap-3 text-sm">
                    <span className={site === "Douglass v3" ? "font-semibold text-black" : "text-gray-600"}>{site}</span>
                    <span className="font-mono text-[#1D4ED8]">{words}</span>
                    <span className="text-gray-400 text-xs text-right">{note}</span>
                  </div>
                ))}
              </div>
              <p className="text-xs text-gray-400 mt-5">4.8&times; the words of the best page in the audit, while saying less. That number set the whole redesign&rsquo;s target.</p>
            </div>
          </div>

          {/* Decision 2 - the cut */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-xl sm:text-2xl font-semibold text-black mb-4">Removing the audience section to make room for integrations</h3>
              <p className="text-[15px] text-gray-600 leading-relaxed">
                The original page had four audience cards (freelancers, marketers, small businesses, growing teams)
                that described <Hl>almost everyone, and so said very little</Hl>. I gave that space to integrations
                instead, which carried more useful information. A reminder that cutting things is a real design
                decision, not a last resort.
              </p>
            </div>
            <div className="rounded-2xl p-6" style={{ background: "var(--card-blue)", border: "1px solid var(--card-blue-border)" }}>
              <p className="text-[15px] text-gray-600 leading-relaxed">
                <strong className="text-[#1D4ED8]">OUTCOME:</strong>{" "}
                11 sections &rarr; 10, two repeats removed, two missing sections added, zero new page length. The
                strongest content finally sits above the FAQ.
              </p>
            </div>
          </div>
        </section>

        {/* ── REFLECTION ── */}
        <section id="reflection" className="max-w-5xl mx-auto px-4 sm:px-8 py-24 border-t border-gray-100 scroll-mt-24">
          <p className="text-[11px] uppercase tracking-[0.14em] font-medium text-[#1D4ED8] mb-4">Reflection</p>
          <h2 className="text-2xl font-semibold text-black mb-10">What Douglass taught me about earning trust before you have proof</h2>

          <div className="rounded-2xl border border-[#1D4ED8] mb-12">
            <div className="rounded-2xl px-10 py-10 space-y-8">
              {[
                {
                  title: "I learned to explain my design decisions",
                  body: (
                    <>
                      I used to rely on phrases like “this feels cluttered” or “this reads too long.” As I started
                      <Hl> counting words, steps, and menu options</Hl>, I became better at explaining why something
                      needed to change instead of relying on instinct alone.
                    </>
                  ),
                },
                {
                  title: "I didn’t need years of experience to make good decisions",
                  body: (
                    <>
                      I sometimes doubted whether I had enough experience to make bigger design calls. Studying
                      products that worked well helped me understand what made them effective. I started focusing on
                      <Hl> the thinking behind good design</Hl>, not just how it looked.
                    </>
                  ),
                },
                {
                  title: "The landing page and product are one experience",
                  body: (
                    <>
                      I used to treat them as separate tasks. Working on both helped me see how much consistency
                      matters. When the same answer card works across the homepage and product,
                      <Hl> the experience feels more connected</Hl>, and users know what to expect.
                    </>
                  ),
                },
              ].map((item, i) => (
                <div key={i} className="flex gap-6">
                  <span className="text-[#93aff5] font-medium shrink-0 text-sm pt-0.5">{i + 1}.</span>
                  <div>
                    <p className="text-sm font-bold text-black mb-2">{item.title}</p>
                    <p className="text-[15px] text-gray-600 leading-relaxed">{item.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl p-8 border-2 border-[#4d7a52]/30 bg-white">
            <p className="text-sm font-semibold text-[#4d7a52] mb-3">What I&rsquo;d do differently</p>
            <p className="text-[15px] text-gray-600 leading-relaxed">
              If I did this again, I&rsquo;d test my decisions instead of just reasoning my way to them. A lot of the
              calls I made, like the confidence dot, the card layout, and the order of the page, are{" "}
              <Hl>things I argued for, not things I proved</Hl>. The honest truth is that I believe in the thinking,
              but I&rsquo;d want to put it in front of real users before I fully trust the outcome.
            </p>
          </div>
        </section>

        {/* ── NEXT WORK ── */}
        <div className="max-w-5xl mx-auto px-4 sm:px-8 py-16 flex justify-between">
          <a
            href="/sparc"
            className="group flex items-center gap-3 text-sm font-medium text-[#1D4ED8] hover:opacity-70 transition-opacity"
          >
            <span className="text-lg transition-transform duration-300 group-hover:-translate-x-1">←</span>
            view previous work
          </a>
          <a
            href="/copilot"
            className="group flex items-center gap-3 text-sm font-medium text-[#1D4ED8] hover:opacity-70 transition-opacity"
          >
            view next work
            <span className="text-lg transition-transform duration-300 group-hover:translate-x-1">→</span>
          </a>
        </div>

        {/* ── FOOTER ── */}
        <Footer />

      </main>
    </div>
  );
}
