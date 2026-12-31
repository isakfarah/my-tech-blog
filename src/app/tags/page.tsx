import Link from "next/link";
import type { Metadata } from "next";
import { getAllTags } from "../../../lib/mdx";

export const metadata: Metadata = {
  title: "Tags",
  alternates: { canonical: "/tags" },
};

export default function TagsPage() {
  return (
    <>
      <header className="page-header">
        <h1>Tags</h1>
      </header>
      <div className="ruled">
        {getAllTags().map(({ tag, count }) => (
          <div key={tag} className="index-row">
            <Link href={`/tags/${tag}`}>#{tag}</Link>
            <span className="meta">
              {count} {count === 1 ? "post" : "posts"}
            </span>
          </div>
        ))}
      </div>
    </>
  );
}
