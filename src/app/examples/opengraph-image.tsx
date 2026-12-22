import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const size = ogSize;
export const contentType = ogContentType;
export const alt = "דוגמאות למענה טלפוני לעסק לפי ענף | בוטיפון";

export default function Image() {
  return ogImage(["ככה נשמעת המרכזייה", "אצל עסקים כמו שלכם"], "דוגמאות לפי סוג עסק");
}
