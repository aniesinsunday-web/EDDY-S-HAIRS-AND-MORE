import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Gallery from './components/Gallery';
import Booking from './components/Booking';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';
import ImageModal from './components/ImageModal';
import './App.css';

export default function App() {
  const [selectedService, setSelectedService] = useState('Hair Styling & Care');
  const [modalImage, setModalImage] = useState(null);

  const scrollToSection = (sectionId) => {
    const el = document.querySelector(sectionId);
    if (el) {
      const navHeight = 80;
      const elementPosition = el.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navHeight;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const handleBookNow = () => {
    scrollToSection('#booking');
  };

  const handleSelectService = (serviceName) => {
    setSelectedService(serviceName);
    scrollToSection('#booking');
  };

  const handleBookStyle = (styleTitle) => {
    // If the style is a braid, set service to Luxury Braiding, if wig, set to Wig Installation, etc.
    if (styleTitle.toLowerCase().includes('braid') || styleTitle.toLowerCase().includes('cornrow')) {
      setSelectedService('Luxury Braiding');
    } else if (styleTitle.toLowerCase().includes('wig') || styleTitle.toLowerCase().includes('lace')) {
      setSelectedService('Wig Installation & Customization');
    } else if (styleTitle.toLowerCase().includes('glam') || styleTitle.toLowerCase().includes('makeup')) {
      setSelectedService('Glamour Makeup');
    } else if (styleTitle.toLowerCase().includes('nail') || styleTitle.toLowerCase().includes('gel') || styleTitle.toLowerCase().includes('pedicure')) {
      setSelectedService('Manicure & Pedicure');
    } else {
      setSelectedService('Hair Styling & Care');
    }
    scrollToSection('#booking');
  };

  return (
    <div className="salon-app">
      {/* Navigation Bar */}
      <Navbar onBookNowClick={handleBookNow} />

      {/* Main Content */}
      <main>
        {/* Hero Section */}
        <Hero
          onBookClick={handleBookNow}
          onExploreServicesClick={() => scrollToSection('#services')}
        />

        {/* About Us Section */}
        <About onBookClick={handleBookNow} />

        {/* Services Section */}
        <Services onSelectService={handleSelectService} />

        {/* Gallery Section */}
        <Gallery
          onSelectImage={(item) => setModalImage(item)}
          onBookStyle={handleBookStyle}
        />

        {/* Client Reviews Section */}
        <Testimonials />

        {/* Appointment Booking Section */}
        <Booking preselectedService={selectedService} />
      </main>

      {/* Footer */}
      <Footer onNavigate={scrollToSection} />

      {/* Lightbox Image Modal */}
      <ImageModal
        item={modalImage}
        onClose={() => setModalImage(null)}
        onBookStyle={handleBookStyle}
      />
    </div>
  );
}
