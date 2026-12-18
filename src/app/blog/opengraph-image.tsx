import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const size = ogSize;
export const contentType = ogContentType;
export const alt = "מרכז ידע: בוט טלפוני AI, מרכזייה בענן ו-CRM | בוטיפון";

export default function Image() {
  return ogImage(["מרכז ידע:", "בוט טלפוני AI, מרכזייה ו-CRM"], "מדריכים והשוואות לעסקים");
}
