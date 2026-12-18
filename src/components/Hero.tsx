import Image from "next/image";

export function Hero() {
  return (
    <section
      id="top"
      className="relative isolate min-h-[100svh] overflow-hidden bg-navy-deep"
    >
      <Image
        src="/images/header.jpg"
        alt="USA Patriot Project — Unite, Organize, Take Action"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-b from-navy-deep/50 via-navy-deep/20 to-navy-deep/92"
      />
      <div
        aria-hidden
        className="hero-glow pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-[radial-gradient(ellipse_at_bottom,rgba(201,162,39,0.35),transparent_70%)]"
      />

      <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-6xl flex-col justify-end px-5 pb-16 pt-28 sm:px-8 sm:pb-20">
        <p className="animate-fade-rise font-[family-name:var(--font-display)] text-xs tracking-[0.35em] text-gold-soft uppercase sm:text-sm">
          The USA Patriot Project
        </p>
        <h1 className="animate-fade-rise-delay mt-3 max-w-3xl font-[family-name:var(--font-display)] text-4xl leading-[1.05] font-bold text-ivory sm:text-5xl lg:text-6xl">
          <span className="gold-shimmer">Unite · Organize · Take Action</span>
        </h1>
        <p className="animate-fade-rise-delay-2 mt-5 max-w-xl text-base leading-relaxed text-ivory/90 sm:text-lg">
          Follow the movement on X and explore our public network on COMPART.
        </p>
        <div className="animate-fade-rise-delay-2 mt-8 flex flex-wrap items-center gap-3">
          <a
            href="#updates"
            className="rounded-sm bg-crimson px-6 py-3 text-sm font-semibold tracking-[0.12em] text-ivory uppercase shadow-[0_10px_30px_rgba(178,34,52,0.35)] transition hover:bg-crimson-bright"
          >
            Latest Updates
          </a>
          <a
            href="#network"
            className="rounded-sm border border-gold/60 bg-navy/40 px-6 py-3 text-sm font-semibold tracking-[0.12em] text-gold-soft uppercase backdrop-blur-sm transition hover:border-gold-bright hover:bg-navy/60"
          >
            View Network
          </a>
        </div>
      </div>
    </section>
  );
}
