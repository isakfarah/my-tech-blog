import fs from "fs/promises";
import path from "path";
import { ImageResponse } from "next/og";

export const shareImageSize = { width: 1200, height: 630 };

const font = (file: string) =>
  fs.readFile(path.join(process.cwd(), "src/assets/fonts", file));

/** Largest size at which the wrapped title fits between the two strips. */
function titleSize(title: string) {
  const width = 1040;
  const height = 360;
  const charWidth = 0.49; // in em, a safe average for these capitals
  const smallest = 56;

  for (let size = 150; size > smallest; size -= 4) {
    const perLine = Math.floor(width / (size * charWidth));
    let lines = 1;
    let used = 0;
    let longest = 0;
    for (const { length } of title.split(/\s+/)) {
      longest = Math.max(longest, length);
      if (used > 0 && used + 1 + length > perLine) {
        lines++;
        used = length;
      } else {
        used += (used > 0 ? 1 : 0) + length;
      }
    }
    if (longest <= perLine && lines * size <= height) return size;
  }
  return smallest;
}

/** The picture shown when a link is shared: the title on a race bib. */
export async function shareImage(title: string) {
  const [archivo, mono] = await Promise.all([
    font("Archivo-CondensedBlack.ttf"),
    font("IBMPlexMono-SemiBold.ttf"),
  ]);

  const pin = {
    position: "absolute" as const,
    width: 34,
    height: 34,
    borderRadius: 17,
    background: "#17150f",
  };

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          background: "#ffffff",
          color: "#17150f",
          fontFamily: "Plex Mono",
          fontSize: 34,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            height: 104,
            background: "#fcb32c",
          }}
        >
          unoptimized_
        </div>
        <div
          style={{
            flex: 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "0 80px",
            textAlign: "center",
            textWrap: "balance",
            fontFamily: "Archivo",
            fontSize: titleSize(title),
            lineHeight: 1,
            letterSpacing: "0.01em",
            textTransform: "uppercase",
          }}
        >
          {title}
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            height: 104,
            padding: "0 96px",
            borderTop: "4px dashed #b9b7b0",
          }}
        >
          <span>Isak Farah</span>
          <span>isakfarah.xyz</span>
        </div>
        <div style={{ ...pin, top: 34, left: 34 }} />
        <div style={{ ...pin, top: 34, right: 34 }} />
        <div style={{ ...pin, bottom: 34, left: 34 }} />
        <div style={{ ...pin, bottom: 34, right: 34 }} />
      </div>
    ),
    {
      ...shareImageSize,
      fonts: [
        { name: "Archivo", data: archivo, weight: 900 },
        { name: "Plex Mono", data: mono, weight: 600 },
      ],
    }
  );
}
