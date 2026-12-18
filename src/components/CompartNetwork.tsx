export function CompartNetwork() {
  return (
    <section
      id="network"
      className="relative bg-[linear-gradient(180deg,#f7f4ee_0%,#efe8d8_55%,#e8dfcc_100%)] px-5 py-16 sm:px-8 sm:py-24"
    >
      <div className="mx-auto max-w-6xl">
        <div className="animate-fade-rise section-rule mb-6" />
        <div className="animate-fade-rise flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <h2 className="font-[family-name:var(--font-display)] text-3xl font-bold text-navy sm:text-5xl">
              COMPART Network
            </h2>
            <p className="mt-4 text-base leading-relaxed text-navy/80 sm:text-lg">
              The public map of The USA Patriot Project—members, chapters, and
              shared civic connections. This is where the network lives.
            </p>
          </div>
          <a
            href="https://compart.network/networks/the-usa-patriot-project"
            target="_blank"
            rel="noopener noreferrer"
            className="animate-fade-rise-delay inline-flex shrink-0 items-center justify-center self-start rounded-sm border border-navy/20 bg-ivory/80 px-5 py-2.5 text-xs font-semibold tracking-[0.14em] text-navy uppercase transition hover:border-navy/40 hover:bg-ivory lg:self-auto"
          >
            Open on COMPART
          </a>
        </div>

        <div className="animate-fade-rise-delay-2 mt-10 overflow-hidden rounded-sm border border-navy/10 bg-ivory shadow-[0_24px_60px_rgba(11,31,58,0.12)]">
          <iframe
            src="https://compart.network/api/public/networks/the-usa-patriot-project/embed"
            width="100%"
            height="640"
            loading="lazy"
            title="The USA Patriot Project on COMPART"
            className="block min-h-[520px] w-full border-0 sm:min-h-[640px]"
          />
        </div>
      </div>
    </section>
  );
}
