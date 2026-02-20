import Image from "next/image";
import Link from "next/link";

export const metadata = {
  title: "Linseed — Collaboration through understanding",
  description:
    "Linseed is a collaborative infrastructure built on the A-R-R-A Framework.",
};

export default function LinseedLanding() {
  return (
    <main className="relative min-h-screen bg-[var(--linseed-bg)] text-[var(--linseed-ink)]">
      <div className="linseed-grain" />
      <div className="linseed-vignette" />

      <div className="relative z-10 mx-auto max-w-6xl px-6 py-10 md:py-14">

        {/* HEADER */}
        <header className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <Image
              src="/linseed-logo.png"
              alt="Linseed"
              width={34}
              height={34}
              priority
              className="opacity-100"
            />
            <div>
              <div className="text-[11px] tracking-[0.32em] uppercase text-[var(--linseed-ink-muted)]">
                Linseed
              </div>
              <div className="text-sm text-[var(--linseed-ink-muted)]">
                Collaborative Infrastructure
              </div>
            </div>
          </div>

          <nav className="hidden md:flex gap-6 text-sm text-[var(--linseed-ink-muted)]">
            <Link href="#case" className="hover:text-white transition">
              Case study
            </Link>
            <Link href="#principles" className="hover:text-white transition">
              Principles
            </Link>
            <Link href="#contact" className="hover:text-white transition">
              Contact
            </Link>
          </nav>
        </header>

        {/* HERO */}
        <section className="pt-24 md:pt-28">
          <div className="max-w-3xl">
            <p className="text-[11px] tracking-[0.32em] uppercase text-[var(--linseed-ink-muted)]">
              Launching soon
            </p>

            <h1 className="mt-5 text-5xl md:text-6xl leading-[1.02] tracking-tight font-semibold linseed-serif">
              Collaboration through understanding.
            </h1>

            <p className="mt-6 text-lg md:text-xl text-[var(--linseed-ink-soft)]">
              A contribution and attribution layer for cultural, creative,
              and institutional ecosystems.
            </p>

            <div className="mt-10 flex gap-3 flex-wrap">
              <a
                href="mailto:hasitha@theroifirm.com"
                className="rounded-full px-6 py-3 text-sm font-medium
                bg-white text-[#0f3f44] hover:opacity-90 transition"
              >
                Request institutional demo
              </a>

              <Link
                href="https://arraframework.org/"
                target="_blank"
                className="rounded-full px-6 py-3 text-sm border border-white/40
                hover:bg-white/10 transition"
              >
                Read A-R-R-A
              </Link>
            </div>
          </div>

          {/* PROOF STRIP */}
          <div id="case" className="mt-16 border-t border-white/20 pt-8">
            <div className="grid md:grid-cols-3 gap-4 text-sm">
              {[
                ["Case study", "Archivist ↗", "https://www.thearchivistgame.art/"],
                ["Founder", "Hasitha Jayathilaka ↗", "https://hasithajayathilaka.com/"],
                ["Status", "Early institutional pilots", ""],
              ].map(([label, value, link]) => (
                <div
                  key={label}
                  className="flex justify-between rounded-2xl px-5 py-4 bg-white/5 backdrop-blur"
                >
                  <span className="text-[var(--linseed-ink-muted)]">{label}</span>
                  {link ? (
                    <Link href={link} target="_blank">
                      {value}
                    </Link>
                  ) : (
                    <span>{value}</span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PRINCIPLES */}
        <section id="principles" className="mt-20 grid md:grid-cols-3 gap-6">
          {[
            ["Contribute","Structure meaningful participation without flattening nuance."],
            ["Attribute","Track origin, credit, stewardship, and responsible reuse."],
            ["Align","Move from disagreement to ethical outcomes."]
          ].map(([title, text]) => (
            <div
              key={title}
              className="rounded-3xl p-7 border border-white/20 bg-white/5 backdrop-blur"
            >
              <div className="text-[11px] uppercase tracking-[0.32em] text-[var(--linseed-ink-muted)]">
                {title}
              </div>
              <p className="mt-3 text-[15px] text-[var(--linseed-ink-soft)]">
                {text}
              </p>
            </div>
          ))}
        </section>

        {/* CONTACT */}
        <section id="contact" className="mt-24 pt-10 border-t border-white/20">
          <div className="text-[11px] uppercase tracking-[0.32em] text-[var(--linseed-ink-muted)]">
            Institutional partnerships
          </div>

          <div className="mt-4 flex flex-col sm:flex-row gap-4">
            <a href="mailto:hasitha@theroifirm.com" className="underline">
              hasitha@theroifirm.com
            </a>

            <Link
              href="https://www.linkedin.com/company/justlinseed"
              target="_blank"
            >
              Follow on LinkedIn ↗
            </Link>
          </div>

          <p className="mt-8 text-xs max-w-xl text-[var(--linseed-ink-muted)]">
            © {new Date().getFullYear()} Linseed Private Limited. All rights reserved.
            <br />
            Linseed® is a trademark of Linseed Private Limited.
          </p>
        </section>

      </div>
    </main>
  );
}