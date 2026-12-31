import Link from "next/link";
import type { Metadata } from "next";
import { formatDate, getAllPostsMetadata, groupByYear } from "../../../lib/mdx";

export const metadata: Metadata = {
  title: "Archive",
  alternates: { canonical: "/archive" },
};

export default function ArchivePage() {
  return (
    <>
      <header className="page-header">
        <h1>Archive</h1>
      </header>
      {groupByYear(getAllPostsMetadata()).map(([year, list]) => (
        <section key={year} id={year} className="index-group">
          <h2>{year}</h2>
          <div>
            {list.map((post) => (
              <div key={post.slug} className="index-row">
                <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                <time dateTime={post.date} className="meta">
                  {formatDate(post.date, "short")}
                </time>
              </div>
            ))}
          </div>
        </section>
      ))}
    </>
  );
}
