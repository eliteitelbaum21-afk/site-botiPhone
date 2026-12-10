import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const size = ogSize;
export const contentType = ogContentType;
export const alt = "BotiPhone — מרכזייה לעסק, CRM ועובד AI. מערכת אחת.";

export default function Image() {
  return ogImage(["מרכזייה לעסק, CRM ועובד AI.", "מערכת אחת."]);
}
