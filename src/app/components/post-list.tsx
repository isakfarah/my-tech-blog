import Link from "next/link";
import type { PostMetadata } from "../../../lib/mdx";

export function PostList({ posts }: { posts: PostMetadata[] }) {
  if (posts.length === 0) return <p>No posts yet.</p>;

  return (
    <div>
      {posts.map((post) => (
        <article key={post.slug} className="entry">
          <time dateTime={post.date} className="entry-date">
            {post.date}
          </time>
          <div>
            <h3 className="entry-title">
              <Link href={`/blog/${post.slug}`}>{post.title}</Link>
            </h3>
            {post.description && (
              <p className="entry-excerpt">{post.description}</p>
            )}
            <div className="meta">
              <span>{post.readingTime} min read</span>
              {post.tags.map((tag) => (
                <Link key={tag} href={`/tags/${tag}`}>
                  #{tag}
                </Link>
              ))}
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
