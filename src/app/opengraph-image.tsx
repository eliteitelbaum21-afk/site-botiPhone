import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const size = ogSize;
export const contentType = ogContentType;
export const alt = "בוטיפון: מרכזייה ו-CRM עם AI שחי בפנים";

export default function Image() {
  return ogImage(["מרכזייה ו-CRM", "עם AI שחי בפנים."]);
}
