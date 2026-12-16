import CompetencyCards from "@/components/home/CompetencyCards";
import Hero from "@/components/home/Hero";
import Impact from "@/components/home/Impact";
import MethodIntro from "@/components/home/MethodIntro";
import PhotoCarousel from "@/components/home/PhotoCarousel";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";

export default function HomePage() {
  return (
    <div className="mx-auto w-full max-w-[1920px] overflow-x-clip bg-white">
      <Header cartCount={9} />
      <main>
        <Hero />
        <PhotoCarousel />
        <MethodIntro />
        <CompetencyCards />
        <Impact />
      </main>
      <Footer />
    </div>
  );
}
