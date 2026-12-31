import { shareImage, shareImageSize } from "../../lib/share-image";

export const size = shareImageSize;
export const contentType = "image/png";
export const alt = "Built for the long run, on a race bib";

export default function Image() {
  return shareImage("Built for the long run");
}
