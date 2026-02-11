import { Hero } from '@/components/sections/Hero';
import { TrustBar } from '@/components/sections/TrustBar';
import { StatsBar } from '@/components/sections/StatsBar';
import { WhyFurbishy } from '@/components/sections/WhyFurbishy';
import { ProjectShowcase } from '@/components/sections/ProjectShowcase';
import { Testimonial } from '@/components/sections/Testimonial';
import { ProcessTimeline } from '@/components/sections/ProcessTimeline';
import { FounderCredibility } from '@/components/sections/FounderCredibility';
import { ExperienceCenters } from '@/components/sections/ExperienceCenters';
import { FAQ } from '@/components/sections/FAQ';
import { LeadForm } from '@/components/sections/LeadForm';


export default function Home() {
  return (
    <main className="overflow-x-hidden">
      <Hero />
      <TrustBar />
      <StatsBar />
      <WhyFurbishy />
      <ProjectShowcase />
      <Testimonial />
      <ProcessTimeline />
      <FounderCredibility />
      <ExperienceCenters />
      <LeadForm />
      <FAQ />
    </main>
  );
}
