import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { compileMDX } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import rehypeHighlight from "rehype-highlight";

import "./highlight-theme.css";
import {
  formatDate,
  getAllPostsMetadata,
  getPostBySlug,
} from "../../../../lib/mdx";
import { headingsPlugin, type Heading } from "../../../../lib/headings";
import { Toc } from "@/app/components/toc";
import { Callout } from "@/app/components/mdx/callout";
import {
  EventFlow,
  OutboxCompare,
  RetryFlow,
} from "@/app/components/mdx/kafka-diagrams";
import { PostLink } from "@/app/components/mdx/post-link";
import { Pre } from "@/app/components/mdx/code-block";

export function generateStaticParams() {
  return getAllPostsMetadata().map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const { metadata } = await getPostBySlug(slug);
  const url = `/blog/${slug}`;
  return {
    title: metadata.title,
    description: metadata.description,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      siteName: "Unoptimized",
      url,
      title: metadata.title,
      description: metadata.description,
      publishedTime: metadata.date,
      authors: ["Isak Farah"],
      tags: metadata.tags,
    },
    twitter: {
      card: "summary_large_image",
      title: metadata.title,
      description: metadata.description,
    },
  };
}

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const { metadata, content } = await getPostBySlug(slug);

  const headings: Heading[] = [];
  const { content: mdxContent } = await compileMDX({
    source: content,
    components: {
      a: PostLink,
      pre: Pre,
      Callout,
      EventFlow,
      OutboxCompare,
      RetryFlow,
    },
    options: {
      mdxOptions: {
        remarkPlugins: [remarkGfm],
        rehypePlugins: [
          [headingsPlugin, { title: metadata.title, headings }],
          rehypeHighlight,
        ],
      },
    },
  });

  // Posts are sorted newest first: "newer" is the one before, "older" after.
  const posts = getAllPostsMetadata();
  const index = posts.findIndex((p) => p.slug === slug);
  const newer = index > 0 ? posts[index - 1] : undefined;
  const older = index >= 0 ? posts[index + 1] : undefined;

  return (
    <article className="article">
      <div className="article-body">
        <header className="article-header">
          <h1>{metadata.title}</h1>
          {metadata.description && (
            <p className="standfirst">{metadata.description}</p>
          )}
          <div className="meta">
            <time dateTime={metadata.date}>{formatDate(metadata.date)}</time>
            <span>{metadata.readingTime} min read</span>
            {metadata.tags.map((tag) => (
              <Link key={tag} href={`/tags/${tag}`}>
                #{tag}
              </Link>
            ))}
          </div>
        </header>

        <div className="prose">{mdxContent}</div>

        <a
          href="#top"
          className="to-top"
          aria-label="Back to top"
          title="Back to top"
        >
          <ArrowUp aria-hidden className="h-7 w-7" />
        </a>

        {(newer || older) && (
          <nav className="post-footer">
            {older ? (
              <Link href={`/blog/${older.slug}`}>
                <span className="meta">Older</span>
                <span className="t">{older.title}</span>
              </Link>
            ) : (
              <span />
            )}
            {newer && (
              <Link href={`/blog/${newer.slug}`} className="sm:text-right">
                <span className="meta sm:justify-end">Newer</span>
                <span className="t">{newer.title}</span>
              </Link>
            )}
          </nav>
        )}
      </div>
      {headings.length > 1 && <Toc headings={headings} />}
    </article>
  );
}
