import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const size = ogSize;
export const contentType = ogContentType;
export const alt = "מי אנחנו: החזון של בוטיפון";

export default function Image() {
  return ogImage(["לכל עסק,", "הכלים של חברה גדולה"], "מי אנחנו: החזון של בוטיפון");
}
