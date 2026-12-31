import Link from "next/link";

/** Links in posts: other sites open in a new tab, our own pages don't. */
export function PostLink({ href = "", ...props }: React.ComponentProps<"a">) {
  if (/^https?:\/\//.test(href)) {
    return <a {...props} href={href} target="_blank" rel="noopener noreferrer" />;
  }
  return <Link {...props} href={href} />;
}
