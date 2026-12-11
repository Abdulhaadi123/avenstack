import { renderOg, ogSize } from "@/lib/og";

export const alt = "AvenstackTech: software engineering, AI and digital product development";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOg({ eyebrow: "Software engineering · AI · Digital products", title: "We engineer intelligent software and digital products that help businesses move forward." });
}
