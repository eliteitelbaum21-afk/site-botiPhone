import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const size = ogSize;
export const contentType = ogContentType;
export const alt = "בוט לקביעת תורים למקווה | BotiPhone";

export default function Image() {
  return ogImage(["בוט לקביעת תורים", "למקווה"]);
}
