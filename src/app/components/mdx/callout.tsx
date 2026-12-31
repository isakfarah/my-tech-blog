import type { ReactNode } from "react";

/** Tinted box for the one thing in a section that causes real damage. */
export function Callout({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <aside className="callout">
      <p className="callout-title">{title}</p>
      {children}
    </aside>
  );
}
