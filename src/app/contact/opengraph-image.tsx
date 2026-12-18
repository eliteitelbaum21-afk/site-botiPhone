import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const size = ogSize;
export const contentType = ogContentType;
export const alt = "צור קשר וקביעת הדגמה | בוטיפון";

export default function Image() {
  return ogImage(["בואו נדבר.", "הדגמה של 15 דקות"]);
}
