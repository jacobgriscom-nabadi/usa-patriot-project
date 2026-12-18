import { CompartNetwork } from "@/components/CompartNetwork";
import { Hero } from "@/components/Hero";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { XFeed } from "@/components/XFeed";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <Hero />
        <XFeed />
        <CompartNetwork />
      </main>
      <SiteFooter />
    </>
  );
}
