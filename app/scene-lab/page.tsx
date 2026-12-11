import { notFound } from "next/navigation";
import { DeviceShowcase } from "@/components/DeviceShowcase";

/**
 * A development tool, not a page of the site: it shows the 3D device scene alone on a transparent ground, at a fixed size, so
 * that scripts/render-posters.mjs can photograph it for public/devices-poster.webp. In production it does not exist (404).
 */
export const metadata = { title: "Scene lab", robots: { index: false, follow: false } };

export default async function SceneLab({ searchParams }: { searchParams: Promise<{ t?: string }> }) {
  if (process.env.NODE_ENV === "production") notFound();
  const { t } = await searchParams;
  const still = t !== undefined && Number.isFinite(Number(t)) ? Number(t) : 0;
  return (
    <main className="scene-lab">
      <DeviceShowcase label="The device scene" still={still} />
    </main>
  );
}
