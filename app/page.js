import BackedBy from "./components/BackedBy";
import CTASection from "./components/CTASection";
import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import HowItWorks from "./components/HowItWorks";
import WealthOptions from "./components/WealthOptions";
import WhyWealthUp from "./components/WhyWealthUp";

export default function Home() {
  return (
    <>
      <Header />

      <main
        className="
        bg-[linear-gradient(180deg,#EAF4FB_0%,#CFE6F7_100%)]
        font-inter

        px-4 sm:px-6 md:px-10 lg:px-[120px] xl:px-[200px]
        py-6 md:py-10
      "
      >
        <HeroSection />
        <BackedBy />
        <WealthOptions />
        <WhyWealthUp />
        <CTASection />
        <HowItWorks />
      </main>
    </>
  );
}