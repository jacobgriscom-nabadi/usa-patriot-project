export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-gold/20 bg-navy-deep px-5 py-12 text-ivory/80 sm:px-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-[family-name:var(--font-display)] text-lg font-semibold tracking-wide text-gold-soft">
            USA Patriot Project
          </p>
          <p className="mt-2 text-sm">
            Hosted at{" "}
            <span className="text-ivory">theusapatriotproject.net</span>
          </p>
          <p className="mt-1 text-sm tracking-[0.12em] text-ivory/60 uppercase">
            Unite · Organize · Take Action
          </p>
        </div>
        <div className="flex flex-col gap-2 text-sm sm:items-end">
          <a
            href="https://x.com/USAPatriotProjt"
            target="_blank"
            rel="noopener noreferrer"
            className="transition hover:text-gold-soft"
          >
            X / Twitter — @USAPatriotProjt
          </a>
          <a
            href="https://compart.network"
            target="_blank"
            rel="noopener noreferrer"
            className="transition hover:text-gold-soft"
          >
            Network powered by COMPART
          </a>
          <p className="mt-2 text-xs text-ivory/50">
            © {year} USA Patriot Project. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
