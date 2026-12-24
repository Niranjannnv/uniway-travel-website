import { HeroSection, OurStorySection } from "@/components/home/HeroAndStory";
import {
  DestinationsShowcaseSection,
  ExpertiseSection,
} from "@/components/home/DestinationsAndExpertise";
import { JourneySection } from "@/components/home/JourneyAndNetwork";
import {
  ContactCtaSection,
  TestimonialsSection,
  WhyUniwayTravelSection,
} from "@/components/home/TestimonialsWhyCta";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <OurStorySection />
      <DestinationsShowcaseSection />
      <ExpertiseSection />
      <JourneySection />
      <TestimonialsSection />
      <WhyUniwayTravelSection />
      <ContactCtaSection />
    </>
  );
}
