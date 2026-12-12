import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import EnvelopeReveal from '@/components/EnvelopeReveal';
import TextReveal from '@/components/TextReveal';
import ProductShowcase from '@/components/ProductShowcase';
import HorizontalScroll from '@/components/HorizontalScroll';
import Features from '@/components/Features';
import HowItWorks from '@/components/HowItWorks';
import About from '@/components/About';
import Testimonials from '@/components/Testimonials';
import Pricing from '@/components/Pricing';
import CTA from '@/components/CTA';
import Footer from '@/components/Footer';

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <EnvelopeReveal />
      <TextReveal />
      <ProductShowcase />
      <HorizontalScroll />
      <Features />
      <HowItWorks />
      <About />
      <Testimonials />
      <Pricing />
      <CTA />
      <Footer />
    </div>
  );
};

export default Index;
