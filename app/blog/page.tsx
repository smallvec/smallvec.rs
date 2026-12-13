import { existsSync, readdirSync } from "node:fs";
import { join } from "node:path";
import Link from "next/link";

const blogDirectory = join(process.cwd(), "app", "blog");

const posts = readdirSync(blogDirectory, { withFileTypes: true })
  .filter(
    (entry) =>
      entry.isDirectory() && existsSync(join(blogDirectory, entry.name, "page.mdx")),
  )
  .map((entry) => ({
    slug: entry.name,
    title: entry.name
      .split(/[-_]/)
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" "),
  }))
  .sort((a, b) => a.title.localeCompare(b.title));

export default function BlogPage() {
  return (
    <>
      <section className="blog-index-intro">
        <p className="eyebrow">News from the project</p>
        <h1>SmallVec <em>blog.</em></h1>
        <p>
          Release notes, project updates, and stories from maintaining SmallVec.
        </p>
      </section>

      <section className="blog-post-list" aria-label="Blog posts">
        {posts.length > 0 ? (
          posts.map((post) => (
            <article className="blog-post-card" key={post.slug}>
              <h2>
                <Link href={`/blog/${post.slug}`}>{post.title}</Link>
              </h2>
              <Link className="blog-post-link" href={`/blog/${post.slug}`}>
                Read post <span aria-hidden="true">→</span>
              </Link>
            </article>
          ))
        ) : (
          <p className="blog-empty">No posts have been published yet.</p>
        )}
      </section>
    </>
  );
}
