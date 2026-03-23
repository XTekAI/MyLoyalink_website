import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import TrustBar from '@/components/TrustBar';
import About from '@/components/About';
import Features from '@/components/Features';
import WhyChooseUs from '@/components/WhyChooseUs';
import HowItWorks from '@/components/HowItWorks';
import Testimonials from '@/components/Testimonials';
import GlobalAvailability from '@/components/GlobalAvailability';
import CTASection from '@/components/CTASection';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-secondary overflow-x-hidden">
      <Navbar />
      <Hero />
      <TrustBar />
      <About />
      <Features />
      <WhyChooseUs />
      <HowItWorks />
      <Testimonials />
      <GlobalAvailability />
      <CTASection />
      <Contact />
      <Footer />
    </main>
  );
}
