import Script from "next/script";

export function XFeed() {
  return (
    <section
      id="updates"
      className="bg-navy px-5 py-20 text-ivory sm:px-8 sm:py-28"
    >
      <div className="mx-auto max-w-3xl">
        <div className="section-rule mb-6" />
        <h2 className="font-[family-name:var(--font-display)] text-3xl font-bold sm:text-4xl">
          Live Updates
        </h2>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-ivory/80">
          Follow{" "}
          <a
            href="https://x.com/USAPatriotProjt"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-gold-soft underline decoration-gold/40 underline-offset-4 transition hover:text-gold-bright"
          >
            @USAPatriotProjt
          </a>{" "}
          for announcements, organizing notes, and community highlights.
        </p>
        <div className="mt-10 overflow-hidden rounded-sm border border-gold/25 bg-ivory shadow-[0_20px_60px_rgba(0,0,0,0.25)]">
          <a
            className="twitter-timeline"
            data-height="620"
            data-theme="light"
            data-chrome="noheader nofooter transparent"
            href="https://x.com/USAPatriotProjt"
          >
            Posts by @USAPatriotProjt
          </a>
        </div>
      </div>
      <Script
        src="https://platform.twitter.com/widgets.js"
        strategy="lazyOnload"
        charSet="utf-8"
      />
    </section>
  );
}
