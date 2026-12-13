import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader, { Wordmark } from "../components/site-header";

export const metadata: Metadata = {
  title: {
    default: "Blog | SmallVec",
    template: "%s | SmallVec Blog",
  },
  description: "Release notes and updates from the SmallVec project.",
};

export default function BlogLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <SiteHeader />
      <main className="blog-main">
        <div className="blog-content">{children}</div>
      </main>
      <footer className="site-footer section-wrap">
        <Wordmark />
        <Link className="back-to-top" href="/blog">
          All posts
        </Link>
      </footer>
    </>
  );
}
