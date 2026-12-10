import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const size = ogSize;
export const contentType = ogContentType;
export const alt = "מערכת CRM שממלאת את עצמה מהשיחות | BotiPhone";

export default function Image() {
  return ogImage(["מערכת CRM שממלאת", "את עצמה מהשיחות"]);
}
