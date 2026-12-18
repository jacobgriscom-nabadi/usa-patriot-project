import Image from "next/image";

const X_PROFILE = "https://x.com/USAPatriotProjt";

export function Hero() {
  return (
    <section
      id="top"
      className="relative isolate w-full max-w-full overflow-x-hidden bg-navy-deep"
    >
      {/*
        Banner art is 1500×500 with brand elements at the horizontal edges.
        Match that aspect so object-cover does not crop the seal or Capitol;
        keep the image edge-to-edge within the viewport width.
      */}
      <div className="relative aspect-[3/1] w-full max-w-full overflow-hidden">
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
          className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-navy-deep/70 to-transparent"
        />
        <div
          aria-hidden
          className="hero-glow pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-[radial-gradient(ellipse_at_bottom,rgba(201,162,39,0.28),transparent_70%)]"
        />
        <h1 className="sr-only">
          USA Patriot Project — Unite · Organize · Take Action
        </h1>
      </div>

      {/* Action band under the art keeps CTAs off the banner text */}
      <div className="border-t border-gold/25 bg-navy-deep">
        <div className="mx-auto flex max-w-6xl flex-col gap-5 px-5 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-8 sm:py-10">
          <p className="animate-fade-rise max-w-xl text-base leading-relaxed text-ivory/90 sm:text-lg">
            Explore our public COMPART network—then follow the movement on X.
          </p>
          <div className="animate-fade-rise-delay flex flex-wrap items-center gap-3">
            <a
              href="#network"
              className="rounded-sm bg-crimson px-6 py-3 text-sm font-semibold tracking-[0.12em] text-ivory uppercase shadow-[0_10px_30px_rgba(178,34,52,0.35)] transition hover:bg-crimson-bright"
            >
              View Network
            </a>
            <a
              href={X_PROFILE}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-sm border border-gold/70 bg-navy/40 px-6 py-3 text-sm font-semibold tracking-[0.12em] text-gold-soft uppercase transition hover:border-gold-bright hover:bg-navy/60"
            >
              Follow on X
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
