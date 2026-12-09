import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-outline-variant/30 bg-surface-container-lowest py-12">
      <div className="site-shell">
        <div className="flex flex-col justify-between gap-10 lg:flex-row">
          <div>
            <Link href="/" className="font-headline text-lg font-semibold tracking-tight">
              Gaurav Goyal<span className="text-primary">.</span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
              Building useful things. Reading widely.<br />
              Staying curious along the way.
            </p>
          </div>
          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-16 gap-y-8">
            <div>
              <p className="eyebrow">Explore</p>
              <div className="grid grid-cols-2 gap-x-8 gap-y-3 text-sm text-muted">
                <Link href="/projects" className="hover:text-primary">Projects</Link>
                <Link href="/books" className="hover:text-primary">Books</Link>
                <Link href="/blogs" className="hover:text-primary">Writing</Link>
                <Link href="/travel" className="hover:text-primary">Travel</Link>
                <Link href="/lifestyle#markets" className="hover:text-primary">Markets</Link>
                <Link href="/resume" className="hover:text-primary">R&eacute;sum&eacute;</Link>
              </div>
            </div>
            <div>
              <p className="eyebrow">Elsewhere</p>
              <div className="flex flex-col gap-3 text-sm text-muted">
                {[
                  ["GitHub", "https://github.com/gaurav-goy4l"],
                  ["LinkedIn", "https://www.linkedin.com/in/gaurav-goyal-4a850a173/"],
                  ["Medium", "https://medium.com/@gaurav-goyal"],
                ].map(([label, href]) => (
                  <a key={href} href={href} target="_blank" rel="noopener noreferrer" className="hover:text-primary">
                    {label} <span aria-hidden="true">&#8599;</span>
                  </a>
                ))}
              </div>
            </div>
          </nav>
        </div>
        <div className="mt-10 flex flex-wrap justify-between gap-3 border-t border-outline-variant/30 pt-6 text-xs text-muted">
          <span>&copy; {new Date().getFullYear()} Gaurav Goyal</span>
          <span>A personal corner of the internet.</span>
        </div>
      </div>
    </footer>
  );
}
