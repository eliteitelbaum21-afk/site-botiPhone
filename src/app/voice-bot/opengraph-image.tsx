import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const size = ogSize;
export const contentType = ogContentType;
export const alt = "בוט טלפוני AI שעונה בעברית | בוטיפון";

export default function Image() {
  return ogImage(["בוט טלפוני AI", "שעונה בעברית"]);
}
