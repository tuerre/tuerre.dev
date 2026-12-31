import { MetricRows } from "@/components/sections/ProductWork";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { achievements } from "@/lib/data/portfolio";

export default function Achievements() {
  return (
    <section id="achievements" className="screen-line-top screen-line-bottom scroll-mt-16">
      <SectionHeader title="Logros" count={achievements.length} />
      <MetricRows items={achievements} />
    </section>
  );
}
