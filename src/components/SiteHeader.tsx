const links = [
  { href: "#updates", label: "Updates" },
  { href: "#network", label: "Network" },
];

export function SiteHeader() {
  return (
    <header className="absolute inset-x-0 top-0 z-30">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-5 sm:px-8">
        <a
          href="#top"
          className="font-[family-name:var(--font-display)] text-sm font-semibold tracking-[0.18em] text-ivory uppercase drop-shadow-[0_1px_8px_rgba(0,0,0,0.55)] sm:text-base"
        >
          USA Patriot Project
        </a>
        <nav
          aria-label="Primary"
          className="hidden items-center gap-7 sm:flex"
        >
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium tracking-wide text-ivory/90 transition hover:text-gold-soft"
            >
              {link.label}
            </a>
          ))}
        </nav>
        <a
          href="https://x.com/USAPatriotProjt"
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-sm border border-gold/70 bg-navy/55 px-3.5 py-2 text-xs font-semibold tracking-[0.14em] text-gold-soft uppercase backdrop-blur-sm transition hover:border-gold-bright hover:bg-navy/75 sm:text-[0.7rem]"
        >
          Follow on X
        </a>
      </div>
    </header>
  );
}
