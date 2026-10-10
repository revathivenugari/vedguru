import Navbar from "@/components/Navbar";
import Hero from "@/components/sections/Hero";
import HowItWorks from "@/components/sections/HowItWorks";
import Courses from "@/components/sections/Courses";
import Gurus from "@/components/sections/Gurus";
import Testimonials from "@/components/sections/Testimonials";
import Articles from "@/components/sections/Articles";
import GuruCTA from "@/components/sections/GuruCTA";
import FAQ from "@/components/sections/FAQ";
import Waitlist from "@/components/sections/Waitlist";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <HowItWorks />
        <Courses />
        <Gurus />
        <Testimonials />
        <Articles />
        <GuruCTA />
        <FAQ />
        <Waitlist />
      </main>
      <Footer />
    </>
  );
}
