import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const size = ogSize;
export const contentType = ogContentType;
export const alt = "בוט טלפוני למשרד עורכי דין | BotiPhone";

export default function Image() {
  return ogImage(["בוט טלפוני", "למשרד עורכי דין"]);
}
