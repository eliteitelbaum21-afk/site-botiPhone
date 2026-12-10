import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const size = ogSize;
export const contentType = ogContentType;
export const alt = "ה-CRM שממלא את עצמו מהשיחות | BotiPhone";

export default function Image() {
  return ogImage(["ה-CRM שממלא את עצמו", "מהשיחות"]);
}
