import HeaderV2 from "@/components/layout/HeaderV2";
import HeroSection from "@/components/home/HeroSection";
import JourneySection from "@/components/home/JourneySection";
import ImpactSection from "@/components/home/ImpactSection";
import HomeRuntime from "@/components/home/HomeRuntime";
import "./homepage.css";

export default function HomePage() {
  return (
    <div className="homepage w-full overflow-x-clip bg-white">
      <HeaderV2 cartCount={9} />
      <main>
        <HeroSection />
        <JourneySection />
        <ImpactSection />
      </main>
      <HomeRuntime />
    </div>
  );
}
