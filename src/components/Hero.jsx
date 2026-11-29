import React from 'react';
import { Calendar } from 'lucide-react';

export default function Hero({ onBookClick, onExploreServicesClick }) {
  return (
    <section id="home" className="hero-section">
      {/* Background decorative curved wave */}
      <div className="hero-wave-bg"></div>

      <div className="container hero-container">
        {/* Left Column: Welcome text, heading & buttons */}
        <div className="hero-content">
          <div className="hero-script-greeting">
            <span>Welcome to</span>
            <span className="script-heart">♡</span>
          </div>

          <h1 className="hero-title">
            <span className="hero-title-main">Eddy's Hairs</span>
            <span className="hero-title-accent">and More</span>
          </h1>

          <p className="hero-subtitle">
            Professional hair styling, luxury braiding, HD wig installation, 
            glamour makeup, and spa manicure & pedicure for modern women.
          </p>

          <div className="hero-cta-group">
            <button
              type="button"
              className="btn btn-primary btn-hero-book"
              onClick={onBookClick}
            >
              <Calendar size={18} />
              <span>Book Now</span>
            </button>

            <button
              type="button"
              className="btn btn-outline btn-hero-services"
              onClick={onExploreServicesClick}
            >
              <span>Our Services</span>
            </button>
          </div>
        </div>

        {/* Right Column: Hero Model with Curved Backdrop matching reference */}
        <div className="hero-visual">
          <div className="hero-backdrop-shape"></div>
          <div className="hero-image-frame">
            <img
              src="/IMG-20261122-WA0063.jpg"
              alt="Eddy's Hairs & More Salon Artistry"
              className="hero-model-img"
            />
          </div>
          {/* Curved gradient tail accent at bottom right */}
          <div className="hero-gradient-tail"></div>
        </div>
      </div>
    </section>
  );
}
