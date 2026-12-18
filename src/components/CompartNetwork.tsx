export function CompartNetwork() {
  return (
    <section
      id="network"
      className="bg-[linear-gradient(180deg,#f7f4ee_0%,#efe8d8_100%)] px-5 py-20 sm:px-8 sm:py-28"
    >
      <div className="mx-auto max-w-5xl">
        <div className="section-rule mb-6" />
        <h2 className="font-[family-name:var(--font-display)] text-3xl font-bold text-navy sm:text-4xl">
          COMPART Network
        </h2>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-navy/80">
          Explore The USA Patriot Project on COMPART—our public network map for
          members, chapters, and shared civic connections.
        </p>
        <div className="mt-10 overflow-hidden rounded-sm border border-navy/10 bg-ivory shadow-[0_18px_50px_rgba(11,31,58,0.08)]">
          <iframe
            src="https://compart.network/api/public/networks/the-usa-patriot-project/embed"
            width="100%"
            height="600"
            loading="lazy"
            title="The USA Patriot Project on COMPART"
            className="block w-full border-0"
          />
        </div>
      </div>
    </section>
  );
}
