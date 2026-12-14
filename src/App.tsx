import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { QuickBooking, type EnquiryDraft } from './components/QuickBooking';
import { AboutUs } from './components/AboutUs';
import { FleetSection } from './components/FleetSection';
import { ServicesSection } from './components/ServicesSection';
import { WhyChooseUs } from './components/WhyChooseUs';
import { DestinationsSection } from './components/DestinationsSection';
import { ReviewsSection } from './components/ReviewsSection';
import { GallerySection } from './components/GallerySection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { MobileActionBar } from './components/MobileActionBar';

export function App() {
  const [enquiryDraft, setEnquiryDraft] = useState<EnquiryDraft | null>(null);

  const scrollToSection = (selector: string) => {
    const el = document.querySelector(selector);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleBookScroll = () => {
    scrollToSection('#quick-booking');
  };

  const handleVehicleEnquiry = (vehicleName: string) => {
    setEnquiryDraft({
      vehicle: vehicleName,
      timestamp: Date.now(),
    });
    scrollToSection('#quick-booking');
  };

  const handleServiceEnquiry = (serviceName: string) => {
    setEnquiryDraft({
      service: serviceName,
      timestamp: Date.now(),
    });
    scrollToSection('#quick-booking');
  };

  const handleDestinationPlan = (destinationName: string) => {
    setEnquiryDraft({
      destination: destinationName,
      journeyType: 'Outstation',
      timestamp: Date.now(),
    });
    scrollToSection('#quick-booking');
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-white text-[#101B2B]">
        <Navbar onBookClick={handleBookScroll} />

        <main className="flex-1">
          <Hero
            onExploreFleet={() => scrollToSection('#fleet')}
            onGetQuote={handleBookScroll}
          />

          <QuickBooking draft={enquiryDraft} />

          <AboutUs />

          <FleetSection onEnquireVehicle={handleVehicleEnquiry} />

          <ServicesSection onEnquireService={handleServiceEnquiry} />

          <WhyChooseUs />

          <DestinationsSection onPlanTrip={handleDestinationPlan} />

          <ReviewsSection />

          <GallerySection />

          <ContactSection />
        </main>

        <Footer />

        <MobileActionBar onBookClick={handleBookScroll} />
      </div>
    </MotionConfig>
  );
}

export default App;
