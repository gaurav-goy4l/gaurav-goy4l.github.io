import Image from "next/image";
import Link from "next/link";
import { ArticleCard } from "@/components/ContentCards";
import ZunoFeature from "@/components/ZunoFeature";
import { blogs } from "@/data/blogs";
import { books } from "@/data/books";
import { getAllTravelStories } from "@/lib/travel";

export default function Home() {
  const recentArticles = [...blogs]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 3);
  const latestBook = [...books].sort((a, b) =>
    b.dateRead.localeCompare(a.dateRead)
  )[0];
  const latestTrip = getAllTravelStories()[0];

  return (
    <div className="site-shell">
      <section className="grid items-center gap-12 pb-14 pt-36 lg:grid-cols-[1.3fr_0.8fr] lg:gap-24 lg:pb-20 lg:pt-40">
        <div>
          <p className="eyebrow">Engineer. Builder. Always curious.</p>
          <h1 className="font-headline text-5xl font-semibold leading-[1.12] tracking-[-0.055em] lg:text-7xl">
            Hi, I&apos;m Gaurav.
            <span className="mt-3 block text-primary">I like making<br />things work.</span>
          </h1>
          <p className="mt-7 max-w-lg text-lg leading-relaxed text-muted">
            Software, small useful products, and the ideas that stay with me.
            This is my corner of the internet for what I build, read, and
            discover along the way.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-6">
            <Link href="/projects" className="button-primary">
              Explore my projects <span aria-hidden="true">&rarr;</span>
            </Link>
            <Link href="/blogs" className="text-link">
              Read my writing <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>
          <p className="mt-9 text-xs leading-relaxed text-muted">
            My professional world: quality engineering, test automation &amp; DevOps.
          </p>
        </div>
        <figure className="relative">
          <div className="relative aspect-[0.95] overflow-hidden rounded-2xl">
            <Image
              src="/gaurav.jpg"
              alt="Gaurav on a quiet coastal road"
              fill
              priority
              sizes="(min-width: 1024px) 36vw, 90vw"
              className="object-cover"
            />
          </div>
          <figcaption className="mt-4 flex items-center justify-between gap-4 text-xs text-muted">
            <span>Away from the keyboard.</span>
            <span className="text-tertiary">There&apos;s more to explore <span aria-hidden="true">&#8600;</span></span>
          </figcaption>
        </figure>
      </section>

      <div className="grid grid-cols-2 gap-5 border-y border-outline-variant/40 py-6 lg:grid-cols-4">
        {[
          { number: "01", label: "Building", href: "/projects" },
          { number: "02", label: "Reading", href: "/books" },
          { number: "03", label: "Markets", href: "/lifestyle#markets" },
          { number: "04", label: "Exploring", href: "/travel" },
        ].map((item) => (
          <Link key={item.number} href={item.href} className="group flex items-center gap-4 text-sm">
            <span className="text-xs text-tertiary">{item.number}</span>
            <span className="transition-colors group-hover:text-primary">{item.label}</span>
            <span aria-hidden="true" className="ml-auto pr-4 text-muted">&#8599;</span>
          </Link>
        ))}
      </div>

      <section className="section-space" aria-labelledby="projects-heading">
        <div className="section-row">
          <div>
            <p className="eyebrow">From idea to something useful</p>
            <h2 id="projects-heading" className="section-title">Things I&apos;m building</h2>
          </div>
          <Link href="/projects" className="text-link">View projects <span aria-hidden="true">&rarr;</span></Link>
        </div>
        <ZunoFeature />
      </section>

      <section className="section-space border-t border-outline-variant/40" aria-labelledby="writing-heading">
        <div className="section-row">
          <div>
            <p className="eyebrow">Ideas worth writing down</p>
            <h2 id="writing-heading" className="section-title">Notes from the journey</h2>
          </div>
          <Link href="/blogs" className="text-link">All writing <span aria-hidden="true">&rarr;</span></Link>
        </div>
        <div>
          {recentArticles.map((article) => <ArticleCard key={article.url} article={article} />)}
        </div>
      </section>

      <section className="section-space border-t border-outline-variant/40" aria-labelledby="interests-heading">
        <div className="section-row">
          <div>
            <p className="eyebrow">Beyond the code</p>
            <h2 id="interests-heading" className="section-title">A few other rabbit holes</h2>
          </div>
          <Link href="/lifestyle" className="text-link">Explore my interests <span aria-hidden="true">&rarr;</span></Link>
        </div>
        <div className="grid gap-5 lg:grid-cols-3">
          <Link href="/books" className="interest-card group">
            <span aria-hidden="true" className="material-symbols-outlined text-primary">auto_stories</span>
            <p className="eyebrow mt-6">The bookshelf</p>
            <h3 className="font-headline text-2xl font-semibold">{latestBook?.title ?? "Reading & ideas"}</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              {latestBook ? `By ${latestBook.author}. A reading note on the ideas that stick, not just another finished book.` : "Books, personal takeaways, and ideas to return to."}
            </p>
            <span className="text-link mt-7">Browse reading notes <span aria-hidden="true">&rarr;</span></span>
          </Link>
          <Link href="/lifestyle#markets" className="interest-card group">
            <span aria-hidden="true" className="material-symbols-outlined text-tertiary">monitoring</span>
            <p className="eyebrow mt-6">Money &amp; markets</p>
            <h3 className="font-headline text-2xl font-semibold">Understanding businesses</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              An interest in finance and stock analysis, and a reason to build
              better tools for keeping track of money.
            </p>
            <span className="text-link mt-7">Explore this interest <span aria-hidden="true">&rarr;</span></span>
          </Link>
          <Link href={latestTrip ? `/travel/${latestTrip.slug}` : "/travel"} className="interest-card group">
            <span aria-hidden="true" className="material-symbols-outlined text-primary">landscape</span>
            <p className="eyebrow mt-6">Outside the routine</p>
            <h3 className="font-headline text-2xl font-semibold">{latestTrip?.title ?? "Places & perspectives"}</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              {latestTrip?.excerpt ?? "Travel stories and a change of perspective away from the screen."}
            </p>
            <span className="text-link mt-7">Read travel stories <span aria-hidden="true">&rarr;</span></span>
          </Link>
        </div>
      </section>

      <section className="grid gap-8 border-t border-outline-variant/40 py-16 lg:grid-cols-[1fr_1.4fr]">
        <div>
          <p className="eyebrow">The professional side</p>
          <h2 className="section-title">Reliable software.<br />Thoughtful engineering.</h2>
        </div>
        <div>
          <p className="max-w-xl leading-relaxed text-muted">
            My work spans test automation, CI/CD, and infrastructure. I care
            about systems that are easier to trust, maintain, and ship.
            The full career story lives in my r&eacute;sum&eacute;.
          </p>
          <Link href="/resume" className="text-link mt-6">Experience &amp; r&eacute;sum&eacute; <span aria-hidden="true">&rarr;</span></Link>
        </div>
      </section>

      <section className="contact-panel mb-16 flex flex-wrap items-center justify-between gap-8 rounded-2xl p-8 lg:p-12">
        <div>
          <p className="eyebrow">Good conversations welcome</p>
          <h2 className="section-title">Building something interesting?</h2>
          <p className="mt-4 text-sm text-muted">Software, books, markets, or a place worth visiting. Let&apos;s talk.</p>
        </div>
        <a href="https://www.linkedin.com/in/gaurav-goyal-4a850a173/" target="_blank" rel="noopener noreferrer" className="button-primary">
          Connect on LinkedIn <span aria-hidden="true">&#8599;</span>
        </a>
      </section>
    </div>
  );
}
