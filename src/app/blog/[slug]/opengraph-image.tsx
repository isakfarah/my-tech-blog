import { getAllPostsMetadata, getPostBySlug } from "../../../../lib/mdx";
import { shareImage, shareImageSize } from "../../../../lib/share-image";

export const size = shareImageSize;
export const contentType = "image/png";
export const alt = "The post title on a race bib";

export function generateStaticParams() {
  return getAllPostsMetadata().map(({ slug }) => ({ slug }));
}

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const { metadata } = await getPostBySlug(slug);
  return shareImage(metadata.title);
}
