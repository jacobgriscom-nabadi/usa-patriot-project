"use client";

import { useEffect, useRef } from "react";

declare global {
  interface Window {
    twttr?: {
      widgets: {
        load: (element?: HTMLElement) => void;
      };
    };
  }
}

function loadTwitterWidgets(container: HTMLElement) {
  const boot = () => window.twttr?.widgets.load(container);

  if (window.twttr?.widgets) {
    boot();
    return;
  }

  const existing = document.querySelector<HTMLScriptElement>(
    'script[src="https://platform.twitter.com/widgets.js"]',
  );

  if (existing) {
    existing.addEventListener("load", boot, { once: true });
    // Script may already be loaded without twttr ready yet
    boot();
    return;
  }

  const script = document.createElement("script");
  script.src = "https://platform.twitter.com/widgets.js";
  script.async = true;
  script.onload = boot;
  document.body.appendChild(script);
}

export function XFeed() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = containerRef.current;
    if (!node) return;
    loadTwitterWidgets(node);
  }, []);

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
        <div
          ref={containerRef}
          className="mt-10 min-h-[620px] overflow-hidden rounded-sm border border-gold/25 bg-ivory p-2 shadow-[0_20px_60px_rgba(0,0,0,0.25)]"
        >
          <a
            className="twitter-timeline"
            data-height="600"
            data-theme="light"
            data-chrome="nofooter noborders"
            data-dnt="true"
            href="https://twitter.com/USAPatriotProjt?ref_src=twsrc%5Etfw"
          >
            Posts by @USAPatriotProjt
          </a>
        </div>
        <p className="mt-4 text-sm text-ivory/65">
          Timeline not loading?{" "}
          <a
            href="https://x.com/USAPatriotProjt"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gold-soft underline decoration-gold/40 underline-offset-2 hover:text-gold-bright"
          >
            Open @USAPatriotProjt on X
          </a>
          .
        </p>
      </div>
    </section>
  );
}
