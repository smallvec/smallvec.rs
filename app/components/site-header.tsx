import Link from "next/link";

const smallvecOpenCollectiveUrl = "https://opencollective.com/smallvec";

function ArrowUpRight() {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" fill="none">
      <path d="M4 12 12 4M5 4h7v7" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

export function Wordmark() {
  return (
    <Link className="wordmark" href="/" aria-label="SmallVec home">
      <span className="wordmark-icon" aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
      </span>
      <span>smallvec</span>
    </Link>
  );
}

export default function SiteHeader() {
  return (
    <header className="site-header">
      <Wordmark />
      <nav className="site-nav" aria-label="Main navigation">
        <Link className="nav-link" href="/blog">
          Blog
        </Link>
        <a className="nav-sponsor" href={smallvecOpenCollectiveUrl} target="_blank" rel="noreferrer">
          <span className="nav-sponsor-full">Support SmallVec maintenance</span>
          <span className="nav-sponsor-short">Support</span>
          <ArrowUpRight />
        </a>
      </nav>
    </header>
  );
}
