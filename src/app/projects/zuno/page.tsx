import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Zuno - Project overview",
  description: "A local-first personal second brain for money, reading, and daily life.",
};

export default function ZunoPage() {
  return (
    <div className="site-shell pb-20">
      <div className="pt-32">
        <Link href="/projects" className="text-link"><span aria-hidden="true">&larr;</span> All projects</Link>
      </div>
      <div className="[&_.page-header]:pt-10">
        <PageHeader
          eyebrow="Personal project / Local-first"
          title="Zuno. A little less scattered."
          description="A personal second brain that brings money, reading, and everyday routines into one place. Built as a hands-on product, not just a portfolio exercise."
        />
      </div>
      <div className="grid gap-8 border-y border-outline-variant/40 py-7 sm:grid-cols-3">
        {[
          ["Focus", "Personal finance & daily life"],
          ["Built with", "React Native, TypeScript, SQLite"],
          ["Approach", "Local-first, with a read-only website"],
        ].map(([label, value]) => (
          <div key={label}>
            <p className="eyebrow">{label}</p>
            <p className="text-sm leading-relaxed">{value}</p>
          </div>
        ))}
      </div>
      <div className="grid gap-12 py-16 lg:grid-cols-[0.7fr_1.3fr]">
        <h2 className="section-title">One place for the<br />everyday details.</h2>
        <div className="space-y-5 leading-relaxed text-muted">
          <p>
            Spending, investments, books, and routines tend to end up in
            different places. Zuno brings these related parts of daily life
            together, with two main worlds: Money and Life.
          </p>
          <p>
            It is also where my interests meet my engineering work: building
            something useful, thinking carefully about data, and making
            repeatable everyday tasks simpler.
          </p>
        </div>
      </div>
      <div className="grid gap-5 lg:grid-cols-2">
        {[
          { icon: "account_balance_wallet", title: "Money", text: "Spending, recurring payments, accounts, and investments. A single place to understand the pieces instead of treating each one as a separate tool." },
          { icon: "auto_stories", title: "Life", text: "A bookshelf and reading log alongside daily routines. Useful personal context that goes beyond a financial dashboard." },
          { icon: "storage", title: "Local-first foundation", text: "SQLite keeps the application's data on the device. The native app is the writer; the website provides a read-only view." },
          { icon: "code", title: "Built across the stack", text: "A TypeScript core, a React Native interface, and platform-specific integrations. Product decisions and data modelling are part of the work, not just the screens." },
        ].map((item) => (
          <section key={item.title} className="surface-card p-8">
            <span aria-hidden="true" className="material-symbols-outlined text-primary">{item.icon}</span>
            <h2 className="mt-5 font-headline text-2xl font-semibold">{item.title}</h2>
            <p className="mt-4 text-sm leading-relaxed text-muted">{item.text}</p>
          </section>
        ))}
      </div>
      <aside className="mt-10 border-l-2 border-primary/50 py-2 pl-6">
        <p className="text-sm leading-relaxed text-muted">
          This is a project overview, not a public app launch. No download or
          live demo is published here, and personal financial data is not shown.
        </p>
      </aside>
      <Link href="/lifestyle#markets" className="text-link mt-12">More about money &amp; markets <span aria-hidden="true">&rarr;</span></Link>
    </div>
  );
}
