import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Story from "@/components/Story";
import PodcastUniverse from "@/components/PodcastUniverse";
import Episodes from "@/components/Episodes";
import Stats from "@/components/Stats";
import Speaking from "@/components/Speaking";
import BrandBreak from "@/components/BrandBreak";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Story />
        <BrandBreak />
        <PodcastUniverse />
        <Episodes />
        <Stats />
        <Speaking />
        <Footer />
      </main>
    </>
  );
}