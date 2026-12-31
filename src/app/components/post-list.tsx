import Link from "next/link";
import {
  ArrowRight,
  Coffee,
  Footprints,
  Globe,
  Terminal,
  Waypoints,
  type LucideIcon,
} from "lucide-react";
import type { PostMetadata } from "../../../lib/mdx";

/** First match wins, so put specific tags before broad ones. */
const icons: [tag: string, Icon: LucideIcon][] = [
  ["kafka", Waypoints],
  ["java", Coffee],
  ["running", Footprints],
  ["world", Globe],
];

function PostIcon({ post }: { post: PostMetadata }) {
  const match = icons.find(
    ([tag]) => post.tags.includes(tag) || post.category === tag,
  );
  const Icon = match?.[1] ?? Terminal;
  return (
    <span className="entry-icon" aria-hidden>
      <Icon size={22} strokeWidth={1.75} />
    </span>
  );
}

export function PostList({ posts }: { posts: PostMetadata[] }) {
  if (posts.length === 0) return <p>No posts yet.</p>;

  return (
    <div>
      {posts.map((post) => (
        <article key={post.slug} className="entry">
          <div className="entry-side">
            <PostIcon post={post} />
            <time dateTime={post.date} className="entry-date">
              {post.date}
            </time>
          </div>
          <div className="entry-body">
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
          <ArrowRight className="entry-arrow" size={24} aria-hidden />
        </article>
      ))}
    </div>
  );
}
