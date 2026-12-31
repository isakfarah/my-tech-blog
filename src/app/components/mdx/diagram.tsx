import type { ReactNode } from "react";

type Kind = "plain" | "key" | "kafka" | "fail";

/** Box with a title and a smaller note. Coordinates are in viewBox units. */
export function Box({
  x,
  y,
  w,
  title,
  note,
  kind = "plain",
}: {
  x: number;
  y: number;
  w: number;
  title: string;
  note: string;
  kind?: Kind;
}) {
  return (
    <g className={`d-box d-${kind}`}>
      <rect x={x} y={y} width={w} height={52} rx={6} />
      <text x={x + w / 2} y={y + 22} className="d-title">
        {title}
      </text>
      <text x={x + w / 2} y={y + 40} className="d-note">
        {note}
      </text>
    </g>
  );
}

/** Labelled area that groups boxes belonging to the same system. */
export function Area({
  x,
  y,
  w,
  h,
  label,
  kind = "plain",
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  label: string;
  kind?: Kind;
}) {
  return (
    <g className={`d-area d-${kind}`}>
      <rect x={x + 0.5} y={y + 0.5} width={w - 1} height={h - 1} rx={10} />
      <text x={x + 14} y={y + 24}>
        {label}
      </text>
    </g>
  );
}

export function Arrow({ d, fail }: { d: string; fail?: boolean }) {
  return <path d={d} className={fail ? "d-arrow d-arrow-fail" : "d-arrow"} />;
}

export function Label({
  x,
  y,
  anchor = "start",
  children,
}: {
  x: number;
  y: number;
  anchor?: "start" | "middle" | "end";
  children: string;
}) {
  return (
    <text x={x} y={y} textAnchor={anchor} className="d-label">
      {children}
    </text>
  );
}

/** `id` must be unique on the page: it names the arrowhead markers. */
export function Drawing({
  id,
  width,
  height,
  label,
  className,
  children,
}: {
  id: string;
  width: number;
  height: number;
  label: string;
  className?: string;
  children: ReactNode;
}) {
  const head = (name: string, color: string) => (
    <marker
      id={`${id}-${name}`}
      viewBox="0 0 8 8"
      refX="7"
      refY="4"
      markerWidth="8"
      markerHeight="8"
      markerUnits="userSpaceOnUse"
      orient="auto"
    >
      <path d="M0 0 8 4 0 8z" fill={color} />
    </marker>
  );

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      role="img"
      aria-label={label}
      className={className}
      style={
        {
          "--arrow": `url(#${id}-ok)`,
          "--arrow-fail": `url(#${id}-fail)`,
        } as React.CSSProperties
      }
    >
      <defs>
        {head("ok", "var(--muted)")}
        {head("fail", "var(--red)")}
      </defs>
      {children}
    </svg>
  );
}
