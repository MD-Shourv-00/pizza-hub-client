import { CategoriesSection } from "@/components/HomePageSection/Categories/CategoriesSection";
import { FeaturedMenuSection } from "@/components/HomePageSection/FeaturedMenu/FeaturedMenuSection";
import { Footer } from "@/components/HomePageSection/Footer/Footer";
import { HeroSection } from "@/components/HomePageSection/Hero/HeroSection";
import { HowItWorksSection } from "@/components/HomePageSection/HowItWorks/HowItWorksSection";
import { Navbar } from "@/components/HomePageSection/Navbar/Navbar";
import { WhyChooseUsSection } from "@/components/HomePageSection/WhyChooseUs/WhyChooseUsSection";


export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <FeaturedMenuSection />
        <CategoriesSection/>
        <WhyChooseUsSection />
        <HowItWorksSection />
      </main>
      <Footer />
    </>
  )
}
