import BottomBackground from "@/components/home/BottomBackground";
import CompetencyCards from "@/components/home/CompetencyCards";
import Hero from "@/components/home/Hero";
import Impact from "@/components/home/Impact";
import MethodIntro from "@/components/home/MethodIntro";
import PhotoCarousel from "@/components/home/PhotoCarousel";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";

// Backgrounds (header, hero, bottom section) span the full width.
// Content and decorations stay limited to 1920px.
export default function HomePage() {
  return (
    <div className="w-full overflow-x-clip bg-white">
      <Header cartCount={9} />
      <main>
        <Hero />
        <div className="mx-auto max-w-[1920px]">
          <PhotoCarousel />
          <MethodIntro />
        </div>
        <BottomBackground>
          <CompetencyCards />
          <Impact />
        </BottomBackground>
      </main>
      <div className="mx-auto max-w-[1920px]">
        <Footer />
      </div>
    </div>
  );
}
