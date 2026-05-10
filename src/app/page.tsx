import { HomeSections } from "@/components/home/HomeSections";

/**
 * Marketing homepage composed from legacy Squarespace sections (channel fit, GEO, proof, fits narrative).
 */
export default function Home() {
  return (
    <main id="main-content" className="flex-1">
      <HomeSections />
    </main>
  );
}
