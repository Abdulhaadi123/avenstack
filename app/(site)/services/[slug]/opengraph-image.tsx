import { renderOg, ogSize } from "@/lib/og";
import { serviceBySlug, services } from "@/lib/services";

export const alt = "AvenstackTech service";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = serviceBySlug(slug);
  return renderOg({ eyebrow: "Service", title: s ? `${s.name}: ${s.short}` : "AvenstackTech services" });
}
