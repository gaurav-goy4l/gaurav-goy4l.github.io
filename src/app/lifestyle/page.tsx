import type { Metadata } from "next";
import Link from "next/link";
import { BookCard, TravelCard } from "@/components/ContentCards";
import PageHeader from "@/components/PageHeader";
import { books } from "@/data/books";
import { getAllTravelStories } from "@/lib/travel";

export const metadata: Metadata = {
  title: "Interests",
  description: "Beyond software: reading, finance and stock analysis, and travel.",
};

export default function LifestylePage() {
  const latestBook = [...books].sort((a, b) => b.dateRead.localeCompare(a.dateRead))[0];
  const latestTrip = getAllTravelStories()[0];

  return (
    <div className="site-shell pb-20">
      <PageHeader
        eyebrow="Beyond software"
        title="Follow the curiosity."
        description="Books, businesses, and places I haven't been. The interests that give me new things to think about, and sometimes new things to build."
      />
      <nav aria-label="Interests" className="mb-14 flex flex-wrap gap-6 border-b border-outline-variant/40 pb-6">
        <a href="#reading" className="text-link">Reading <span aria-hidden="true">&#8600;</span></a>
        <a href="#markets" className="text-link">Money &amp; markets <span aria-hidden="true">&#8600;</span></a>
        <a href="#travel" className="text-link">Travel <span aria-hidden="true">&#8600;</span></a>
      </nav>

      <section id="reading" className="pb-16" aria-labelledby="reading-heading">
        <div className="section-row">
          <div>
            <p className="eyebrow">01 / Reading</p>
            <h2 id="reading-heading" className="section-title">Ideas that stay with me</h2>
          </div>
          <Link href="/books" className="text-link">All reading notes <span aria-hidden="true">&rarr;</span></Link>
        </div>
        {latestBook ? <BookCard book={latestBook} /> : <p className="text-muted">Reading notes will appear here as I add them.</p>}
      </section>

      <section id="markets" className="border-t border-outline-variant/40 py-16" aria-labelledby="markets-heading">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-20">
          <div>
            <p className="eyebrow">02 / Money &amp; markets</p>
            <h2 id="markets-heading" className="section-title">Another kind of<br />system to understand.</h2>
            <p className="mt-6 max-w-lg leading-relaxed text-muted">
              Finance and stock analysis are another part of my curiosity:
              understanding businesses, making sense of numbers, and thinking
              about how money works.
            </p>
            <p className="mt-4 max-w-lg text-sm leading-relaxed text-muted">
              No stock analyses are published on this site yet. For now, the
              most tangible expression of this interest is Zuno.
            </p>
          </div>
          <Link href="/projects/zuno" className="surface-card group flex flex-col justify-center p-9">
            <span aria-hidden="true" className="material-symbols-outlined text-tertiary">account_balance_wallet</span>
            <p className="eyebrow mt-6">Where interest becomes a product</p>
            <h3 className="font-headline text-3xl font-semibold">Building Zuno</h3>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              Bringing spending, investments, and everyday life into a
              local-first personal app.
            </p>
            <span className="text-link mt-7">Read the project overview <span aria-hidden="true">&rarr;</span></span>
          </Link>
        </div>
      </section>

      <section id="travel" className="border-t border-outline-variant/40 pt-16" aria-labelledby="travel-heading">
        <div className="section-row">
          <div>
            <p className="eyebrow">03 / Travel</p>
            <h2 id="travel-heading" className="section-title">Somewhere different</h2>
          </div>
          <Link href="/travel" className="text-link">All travel stories <span aria-hidden="true">&rarr;</span></Link>
        </div>
        {latestTrip ? <TravelCard story={latestTrip} /> : <p className="text-muted">Travel stories will appear here as I add them.</p>}
      </section>
    </div>
  );
}
