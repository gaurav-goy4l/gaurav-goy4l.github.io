import type { Metadata } from "next";
import { BookCard } from "@/components/ContentCards";
import PageHeader from "@/components/PageHeader";
import { books } from "@/data/books";

export const metadata: Metadata = {
  title: "Books",
  description: "A personal bookshelf: books, honest ratings, and the ideas that stayed with Gaurav Goyal.",
};

export default function BooksPage() {
  const sorted = [...books].sort((a, b) => b.dateRead.localeCompare(a.dateRead));

  return (
    <div className="site-shell pb-20">
      <PageHeader
        eyebrow="The bookshelf"
        title="Read. Reflect. Return."
        description="Not a race to finish more books. Just a growing collection of reading notes and the ideas I want to carry with me."
      />
      <div className="max-w-4xl space-y-6">
        {sorted.map((book) => <BookCard key={`${book.title}-${book.author}`} book={book} />)}
      </div>
      {sorted.length === 0 && <p className="py-12 text-muted">No reading notes published here yet.</p>}
    </div>
  );
}
