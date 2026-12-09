import Link from "next/link";

export default function ZunoFeature() {
  return (
    <Link
      href="/projects/zuno"
      className="surface-card group grid overflow-hidden lg:grid-cols-2"
    >
      <div className="flex flex-col items-start justify-center p-8 lg:p-12">
        <div className="mb-7 flex flex-wrap items-center gap-3">
          <span className="topic-tag">Personal project</span>
          <span className="text-xs text-muted">Local-first application</span>
        </div>
        <h3 className="font-headline text-4xl font-semibold tracking-tight">
          Zuno<span className="text-primary">.</span>
        </h3>
        <p className="mt-3 text-xl">A little less scattered.</p>
        <p className="mt-5 max-w-md text-sm leading-relaxed text-muted">
          A personal second brain for money, reading, and daily life. An app
          built around keeping useful information together, with local storage
          at its core.
        </p>
        <div className="mt-7 flex flex-wrap gap-2">
          {["React Native", "TypeScript", "SQLite"].map((tag) => (
            <span key={tag} className="topic-tag">
              {tag}
            </span>
          ))}
        </div>
        <span className="text-link mt-9">
          Explore the project <span aria-hidden="true">&rarr;</span>
        </span>
      </div>
      <div className="zuno-visual flex min-h-80 flex-col justify-between p-8 lg:p-12">
        <div className="flex items-center justify-between text-xs text-primary">
          <span className="uppercase tracking-[0.2em]">The idea behind Zuno</span>
          <span aria-hidden="true">&#10035;</span>
        </div>
        <div className="my-10">
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-primary/20 bg-background/40 p-5">
              <span aria-hidden="true" className="material-symbols-outlined text-primary">
                account_balance_wallet
              </span>
              <p className="mt-4 font-headline text-xl">Money</p>
              <p className="mt-2 text-xs leading-relaxed text-muted">
                Spending &amp; investments
              </p>
            </div>
            <div className="rounded-xl border border-primary/20 bg-background/40 p-5">
              <span aria-hidden="true" className="material-symbols-outlined text-tertiary">
                auto_stories
              </span>
              <p className="mt-4 font-headline text-xl">Life</p>
              <p className="mt-2 text-xs leading-relaxed text-muted">
                Reading &amp; routines
              </p>
            </div>
          </div>
          <div className="mx-auto h-6 w-px bg-primary/30" />
          <div className="rounded-xl border border-primary/25 bg-primary/10 p-4 text-center">
            <p className="text-sm text-primary">One local-first home</p>
            <p className="mt-1 text-xs text-muted">Your information, on your device</p>
          </div>
        </div>
        <p className="text-xs text-muted">Product concept &middot; not an app screenshot</p>
      </div>
    </Link>
  );
}
