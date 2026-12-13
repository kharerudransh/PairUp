import CtaSection from "@/components/home/CtaSection";
import FeaturesSection from "@/components/home/FeaturesSection";
import Footer from "@/components/home/Footer";
import HeroSection from "@/components/home/HeroSection";
import HomeNavbar from "@/components/home/HomeNavbar";
import HowItWorks from "@/components/home/HowItWorks";
import TypingDemo from "@/components/home/TypingDemo";
import PageTransition from "@/components/layout/PageTransition";

const Home = () => {
  return (
    <PageTransition className="min-h-screen bg-background text-text">
      <HomeNavbar />

      <main>
        <HeroSection />
        <TypingDemo />
        <FeaturesSection />
        <HowItWorks />
        <CtaSection />
      </main>

      <Footer />
    </PageTransition>
  );
};

export default Home;
