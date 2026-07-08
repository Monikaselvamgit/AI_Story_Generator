import Footer from "../components/Footer";
import CTA from "../components/CTA";
import WhyChooseUs from "../components/WhyChooseUs";
import WorldGallery from "../components/WorldGallery";
import Stats from "../components/Stats";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Features from "../components/Features";
import HowItWorks from "../components/HowItWorks";

function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Features />
      <HowItWorks />
      <Stats />
      <WorldGallery />
      <WhyChooseUs />
      <CTA />
      <Footer />
    </>
  );
}

export default Home;