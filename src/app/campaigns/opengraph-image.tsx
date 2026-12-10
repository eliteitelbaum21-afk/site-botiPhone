import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const size = ogSize;
export const contentType = ogContentType;
export const alt = "חייגן אוטומטי שמדבר עם אלפים במקביל | BotiPhone";

export default function Image() {
  return ogImage(["חייגן אוטומטי", "שמדבר עם אלפים במקביל"]);
}
