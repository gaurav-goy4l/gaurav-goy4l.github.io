import Image from "next/image";
import Link from "next/link";
import type { BlogEntry } from "@/data/blogs";
import type { BookEntry } from "@/data/books";
import type { TravelStoryMeta } from "@/lib/travel";
import { formatMonth } from "@/lib/format";

const platformLabels = {
  medium: "Medium",
  substack: "Substack",
  other: "original site",
};

export function ArticleCard({ article }: { article: BlogEntry }) {
  return (
    <a
      href={article.url}
      target="_blank"
      rel="noopener noreferrer"
      className="article-row group"
    >
      <div className="flex flex-wrap gap-3 text-xs text-muted">
        <time dateTime={article.date}>{formatMonth(article.date)}</time>
        <span className="text-primary">{article.tags?.[0] ?? "Notes"}</span>
      </div>
      <div>
        <h3 className="font-headline text-xl font-semibold leading-snug tracking-tight group-hover:text-primary transition-colors">
          {article.title}
        </h3>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
          {article.description}
        </p>
        <span className="mt-4 inline-block text-xs text-muted">
          Read on {platformLabels[article.platform]}{" "}
          <span aria-hidden="true">&#8599;</span>
          <span className="sr-only"> (opens in a new tab)</span>
        </span>
      </div>
      <span aria-hidden="true" className="text-xl text-primary">
        &#8599;
      </span>
    </a>
  );
}

export function BookCard({ book }: { book: BookEntry }) {
  return (
    <article className="surface-card flex flex-col gap-8 p-7 sm:flex-row sm:p-9">
      {book.coverUrl ? (
        <Image
          src={book.coverUrl}
          alt={`${book.title} cover`}
          width={150}
          height={210}
          className="h-52 w-36 shrink-0 rounded object-cover"
        />
      ) : (
        <div className="book-jacket shrink-0" aria-hidden="true">
          <span className="text-[10px] uppercase tracking-[0.2em]">
            Reading notes
          </span>
          <span className="font-headline text-2xl font-bold leading-tight">
            {book.title}
          </span>
          <span className="text-xs">{book.author}</span>
        </div>
      )}
      <div className="flex flex-1 flex-col justify-center">
        <div className="mb-4 flex flex-wrap items-center gap-3 text-xs text-muted">
          <time dateTime={book.dateRead}>Read {formatMonth(book.dateRead)}</time>
          <span className="rounded-full bg-primary/10 px-3 py-1 text-primary">
            {book.rating} / 5
          </span>
        </div>
        <h2 className="font-headline text-2xl font-semibold tracking-tight">
          {book.title}
        </h2>
        <p className="mt-1 text-sm text-muted">by {book.author}</p>
        <p className="mt-5 max-w-xl text-sm leading-relaxed text-muted">
          {book.takeaway}
        </p>
        <div className="mt-5 flex flex-wrap gap-2">
          {book.tags?.map((tag) => (
            <span key={tag} className="topic-tag">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}

export function TravelCard({ story }: { story: TravelStoryMeta }) {
  return (
    <Link
      href={`/travel/${story.slug}`}
      className="surface-card group grid overflow-hidden sm:grid-cols-[0.8fr_1.2fr]"
    >
      {story.coverImage ? (
        <div className="relative min-h-56">
          <Image
            src={story.coverImage}
            alt={story.title}
            fill
            sizes="(min-width: 640px) 40vw, 100vw"
            className="object-cover"
          />
        </div>
      ) : (
        <div className="travel-marker flex min-h-48 flex-col justify-between p-8">
          <span aria-hidden="true" className="material-symbols-outlined text-4xl">
            landscape
          </span>
          <span className="max-w-48 font-headline text-2xl font-semibold leading-tight">
            {story.location.split(",")[0]}
          </span>
          <span className="text-xs uppercase tracking-widest">Field notes</span>
        </div>
      )}
      <div className="flex flex-col justify-center p-8">
        <p className="text-xs text-tertiary">{story.location}</p>
        <h2 className="mt-3 font-headline text-2xl font-semibold tracking-tight transition-colors group-hover:text-primary">
          {story.title}
        </h2>
        <p className="mt-4 text-sm leading-relaxed text-muted">{story.excerpt}</p>
        <span className="mt-6 text-sm text-primary">
          Read the story <span aria-hidden="true">&rarr;</span>
        </span>
      </div>
    </Link>
  );
}
