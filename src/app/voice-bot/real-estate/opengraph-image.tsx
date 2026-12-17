import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const size = ogSize;
export const contentType = ogContentType;
export const alt = 'בוט טלפוני למתווכי נדל"ן | BotiPhone';

export default function Image() {
  return ogImage(["בוט טלפוני", 'למתווכי נדל"ן']);
}
