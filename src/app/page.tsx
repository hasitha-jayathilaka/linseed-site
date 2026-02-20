import Image from "next/image";
import Link from "next/link";

export const metadata = {
  title: "Linseed - Collaboration through understanding",
  description:
    "Linseed is a collaborative infrastructure built on the A-R-R-A Framework. Launching soon.",
};

export default function LinseedLanding() {
  return (
    <main className="relative min-h-screen bg-[var(--linseed-bg)] text-[var(--linseed-ink)]">
      {/* Ambient layers */}
      <div className="linseed-grain" />
      <div className="linseed-vignette" />

      {/* Content wrapper */}
      <div className="relative z-10 mx-auto max-w-6xl px-6 py-10 md:py-14">

        {/* Header */}
        <header className="flex items-start justify-between gap-6">
          <div className="flex items-center gap-3">
            <Image
              src="/linseed-logo.png"
              alt="Linseed"
              width={34}
              height={34}
              priority
              className="opacity-90"
            />
            <div className="leading-tight">
              <div className="text-[11px] tracking-[0.32em] uppercase text-[color:var(--linseed-ink-muted)]">
                Linseed
              </div>
              <div className="text-sm text-[color:var(--linseed-ink-muted)]">
                Collaborative
              </div>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-6 text-sm text-[color:var(--linseed-ink-muted)]">
            <Link href="#case" className="hover:text-[var(--linseed-ink)] transition">
              Case study
            </Link>
            <Link href="#principles" className="hover:text-[var(--linseed-ink)] transition">
              Principles
            </Link>
            <Link href="#contact" className="hover:text-[var(--linseed-ink)] transition">
              Contact
            </Link>
          </nav>
        </header>

        {/* Hero */}
        <section className="pt-20 md:pt-28">
          <div className="max-w-3xl">
            <p className="text-[11px] tracking-[0.32em] uppercase text-[color:var(--linseed-ink-muted)]">
              Launching soon
            </p>

            <h1 className="mt-5 text-5xl md:text-6xl leading-[1.02] tracking-tight font-semibold linseed-serif">
              Collaboration through understanding.
            </h1>

            <p className="mt-6 text-lg md:text-xl leading-relaxed text-[color:var(--linseed-ink-soft)]">
              A contribution and attribution layer for cultural, creative, and institutional ecosystems.
            </p>

            <p className="mt-6 text-sm text-[color:var(--linseed-ink-muted)]">
              Built and licensed on the{" "}
              <Link
                href="https://arraframework.org/"
                target="_blank"
                className="underline underline-offset-4 hover:opacity-80 transition"
              >
                A-R-R-A Framework
              </Link>.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row gap-3">
              <a
                href="mailto:hasitha@theroifirm.com"
                className="rounded-full px-6 py-3 text-sm font-medium
                bg-[var(--linseed-ink)] text-[var(--linseed-bg)]
                hover:opacity-90 transition"
              >
                Request an institutional demo
              </a>

              <Link
                href="https://arraframework.org/"
                target="_blank"
                className="rounded-full px-6 py-3 text-sm font-medium border
                border-[color:color-mix(in_oklab,var(--linseed-ink),transparent_72%)]
                hover:bg-[color:color-mix(in_oklab,var(--linseed-ink),transparent_92%)]
                transition"
              >
                Read A-R-R-A
              </Link>
            </div>
          </div>

          {/* Proof strip */}
          <div id="case" className="mt-16 border-t pt-8">
            <div className="grid md:grid-cols-3 gap-4 text-sm">
              <div className="flex justify-between rounded-2xl px-5 py-4 bg-black/5">
                <span>Case study</span>
                <Link href="https://www.thearchivistgame.art/" target="_blank">
                  Archivist ↗
                </Link>
              </div>

              <div className="flex justify-between rounded-2xl px-5 py-4 bg-black/5">
                <span>Founder</span>
                <Link href="https://hasithajayathilaka.com/" target="_blank">
                  Hasitha Jayathilaka ↗
                </Link>
              </div>

              <div className="flex justify-between rounded-2xl px-5 py-4 bg-black/5">
                <span>Status</span>
                <span>Early institutional pilots</span>
              </div>
            </div>
          </div>
        </section>

        {/* Principles */}
        <section id="principles" className="mt-20 grid md:grid-cols-3 gap-6">
          {[
            ["Contribute", "Structure meaningful participation without flattening nuance."],
            ["Attribute", "Track origin, credit, stewardship, and responsible reuse."],
            ["Align", "Move from disagreement to ethical outcomes: support, distance, or resistance."]
          ].map(([title, text]) => (
            <div key={title} className="rounded-3xl p-7 border bg-black/5">
              <div className="text-[11px] tracking-[0.32em] uppercase text-[color:var(--linseed-ink-muted)]">
                {title}
              </div>
              <p className="mt-3 text-[15px] text-[color:var(--linseed-ink-soft)]">
                {text}
              </p>
            </div>
          ))}
        </section>

        {/* Contact */}
        <section id="contact" className="mt-24 pt-10 border-t">
          <div className="text-[11px] tracking-[0.32em] uppercase text-[color:var(--linseed-ink-muted)]">
            Institutional partnerships
          </div>

          <div className="mt-4 flex flex-col sm:flex-row gap-4">
            <a href="mailto:hasitha@theroifirm.com" className="underline">
              hasitha@theroifirm.com
            </a>

            <Link href="https://www.linkedin.com/company/justlinseed" target="_blank">
              Follow on LinkedIn ↗
            </Link>
          </div>

          <p className="mt-8 text-xs max-w-xl text-[color:var(--linseed-ink-muted)]">
            © {new Date().getFullYear()} Linseed Private Limited. All rights reserved.
            <br />
            Linseed® is a trademark of Linseed Private Limited. All website content,
            including text, structure, and conceptual framework references,
            is protected under applicable intellectual property laws.
          </p>
        </section>
      </div>
    </main>
  );
}