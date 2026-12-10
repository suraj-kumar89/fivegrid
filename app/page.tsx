import Header from "@/components/home/Header";
import Footer from "@/components/home/Footer";
import ThanksOverlay from "@/components/home/ThanksOverlay";
import MobileBar from "@/components/home/MobileBar";
import SiteEffects from "@/components/SiteEffects";
import Hero from "@/components/home/Hero";
import Marquee from "@/components/home/Marquee";
import Problem from "@/components/home/Problem";
import Difference from "@/components/home/Difference";
import Compare from "@/components/home/Compare";
import Services from "@/components/home/Services";
import Industries from "@/components/home/Industries";
import Capabilities from "@/components/home/Capabilities";
import Engagement from "@/components/home/Engagement";
import Process from "@/components/home/Process";
import Planner from "@/components/home/Planner";
import Faq from "@/components/home/Faq";
import Contact from "@/components/home/Contact";

export default function Home() {
  return (
    <>
      <Header />
      <main id="top">
        <Hero />
        <Marquee />
        <Problem />
        <Difference />
        <Compare />
        <Services />
        <Industries />
        <Capabilities />
        <Engagement />
        <Process />
        <Planner />
        <Faq />
        <Contact />
      </main>
      <ThanksOverlay />
      <MobileBar />
      <Footer />
      <SiteEffects />
    </>
  );
}
