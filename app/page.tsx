import About from "./components/About";
import CoreStack from "./components/CoreStack";
import FaqSection from "./components/FaqSection";
import FeaturedWorks from "./components/FeaturedWorks";
import Hero from "./components/Hero";

export default function Home() {
  return (
    <main className="w-full flex-1">
      <Hero />
      <About />
      <FeaturedWorks />
      <CoreStack />
      <FaqSection />
    </main>
  );
}
