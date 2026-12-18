import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const size = ogSize;
export const contentType = ogContentType;
export const alt = "בוטיפון: מרכזייה ו-CRM במערכת אחת, עם בוט טלפוני AI שעונה לכל שיחה";

export default function Image() {
  return ogImage(["מרכזייה ו-CRM במערכת אחת.", "עם בוט טלפוני AI שעונה לכל שיחה."]);
}
