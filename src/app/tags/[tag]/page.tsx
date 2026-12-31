import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllPostsMetadata, getAllTags } from "../../../../lib/mdx";
import { PostList } from "../../components/post-list";

export function generateStaticParams() {
  return getAllTags().map(({ tag }) => ({ tag }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ tag: string }>;
}) {
  const { tag } = await params;
  return { title: `#${tag}`, alternates: { canonical: `/tags/${tag}` } };
}

export default async function TagPage({
  params,
}: {
  params: Promise<{ tag: string }>;
}) {
  const { tag } = await params;
  const posts = getAllPostsMetadata().filter((p) => p.tags.includes(tag));
  if (posts.length === 0) notFound();

  return (
    <>
      <header className="page-header">
        <h1>#{tag}</h1>
        <p>
          {posts.length} {posts.length === 1 ? "post" : "posts"}.{" "}
          <Link href="/tags" className="link">
            All tags
          </Link>
        </p>
      </header>
      <PostList posts={posts} />
    </>
  );
}
