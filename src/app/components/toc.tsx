"use client";

import { useEffect, useState } from "react";
import type { Heading } from "../../../lib/headings";

export function Toc({ headings }: { headings: Heading[] }) {
  const [active, setActive] = useState(headings[0]?.id);
  const top = Math.min(...headings.map((h) => h.level));

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((e) => e.isIntersecting);
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "0px 0px -70% 0px" }
    );
    for (const { id } of headings) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, [headings]);

  return (
    <nav className="toc" aria-labelledby="toc-title">
      <h2 id="toc-title">On this page</h2>
      {headings.map(({ id, text, level }) => (
        <a
          key={id}
          href={`#${id}`}
          data-sub={level > top}
          aria-current={active === id ? "true" : undefined}
        >
          {text}
        </a>
      ))}
    </nav>
  );
}
