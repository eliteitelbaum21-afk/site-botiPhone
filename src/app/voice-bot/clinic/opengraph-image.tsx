import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const size = ogSize;
export const contentType = ogContentType;
export const alt = "בוט לקביעת תורים למרפאה וקליניקה | BotiPhone";

export default function Image() {
  return ogImage(["בוט לקביעת תורים", "למרפאה וקליניקה"]);
}
