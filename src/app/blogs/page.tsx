import type { Metadata } from "next";
import { ArticleCard } from "@/components/ContentCards";
import PageHeader from "@/components/PageHeader";
import { blogs } from "@/data/blogs";

export const metadata: Metadata = {
  title: "Writing",
  description: "Notes on software engineering, DevOps, testing, and reading by Gaurav Goyal.",
};

export default function BlogsPage() {
  const sorted = [...blogs].sort((a, b) => b.date.localeCompare(a.date));

  return (
    <div className="site-shell pb-20">
      <PageHeader
        eyebrow="Thinking out loud"
        title="Writing & notes."
        description="Things I've learned from building software, working with infrastructure, and getting lost in a good book. Originally published on Medium and Substack."
      />
      <div className="mb-8 flex flex-wrap gap-2">
        {["Software engineering", "Testing", "DevOps", "Reading"].map((topic) => (
          <span key={topic} className="topic-tag">{topic}</span>
        ))}
      </div>
      <div className="border-t border-outline-variant/40">
        {sorted.map((article) => <ArticleCard key={article.url} article={article} />)}
      </div>
      {sorted.length === 0 && <p className="py-12 text-muted">No writing published here yet.</p>}
    </div>
  );
}
