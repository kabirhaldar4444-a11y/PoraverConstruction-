import HeroSection from '../components/HeroSection';
import ProductsSection from '../components/ProductsSection';
import ConsultationBanner from '../components/ConsultationBanner';
import ApplicationsSection from '../components/ApplicationsSection';
import AboutSection from '../components/AboutSection';
import LocationsSection from '../components/LocationsSection';
import ContactSection from '../components/ContactSection';
import NewsSection from '../components/NewsSection';

export default function Home() {
  return (
    <>
      <HeroSection />
      <ProductsSection />
      <ConsultationBanner />
      <ApplicationsSection />
      <AboutSection />
      <LocationsSection />
      <ContactSection />
      <NewsSection />
    </>
  );
}

