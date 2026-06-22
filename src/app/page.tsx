import { Hero } from "@/components/Hero";
import { HomeExplore } from "@/components/HomeExplore";
import { Objectives } from "@/components/Objectives";
import { ValuePillars } from "@/components/ValuePillars";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ValuePillars />
      <Objectives />
      <HomeExplore />
    </>
  );
}
