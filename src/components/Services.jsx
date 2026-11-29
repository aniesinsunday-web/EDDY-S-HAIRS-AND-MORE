import React from 'react';
import { Gem, Leaf, Heart, Star, Sparkles } from 'lucide-react';
import { SERVICES } from '../data/salonData';

export default function Services({ onSelectService }) {
  // Spotlight package combos matching the reference design's 2-card feature row
  const spotlightCombos = [
    {
      id: "combo-1",
      title: "Silk Press & Scalp Steam Therapy",
      description: "Hydrating botanical steam treatment, deep condition, and mirror-shine silk press finish.",
      price: "₦18,000",
      image: "/services/styling.jpg",
      pillStyle: "dark-pill",
      serviceTarget: "Hair Styling & Care"
    },
    {
      id: "combo-2",
      title: "HD Lace Install & Glamour Makeup",
      description: "Flawless transparent lace melt with customized baby hairs, plus camera-ready soft glam.",
      price: "₦50,000",
      image: "/services/wigs.jpg",
      pillStyle: "pink-pill",
      serviceTarget: "Wig Installation & Customization"
    }
  ];

  return (
    <section id="services" className="services-section">
      <div className="container">
        
        {/* Section Header with Decorative Flourish Swirls matching reference */}
        <div className="section-title-wrap text-center">
          <h2 className="reference-section-title">
            <span className="flourish">༺</span> Our Services & Prices <span className="flourish">༻</span>
          </h2>
        </div>

        {/* 5 Service Cards Grid matching reference */}
        <div className="services-reference-grid">
          {SERVICES.map((service, index) => {
            const formattedIndex = String(index + 1).padStart(2, '0');
            return (
              <div
                key={service.id}
                className="service-reference-card"
                onClick={() => onSelectService(service.name)}
              >
                {/* Image Container with Number Badge */}
                <div className="card-image-wrapper">
                  <span className="card-number-badge">{formattedIndex}</span>
                  <img
                    src={service.image}
                    alt={service.name}
                    className="service-card-photo"
                    loading="lazy"
                  />
                </div>

                {/* Card Content */}
                <div className="card-content-area">
                  <h3 className="card-service-title">{service.name}</h3>
                  <p className="card-service-desc">{service.tagline}</p>
                  
                  {/* Price Pill Button */}
                  <div className="card-price-pill-wrap">
                    <button
                      type="button"
                      className="service-price-pill"
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectService(service.name);
                      }}
                      title="Click to book this service"
                    >
                      {service.price}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Spotlight Combos Section (matching the reference's Henna Prices row) */}
        <div className="spotlight-section">
          <div className="section-title-wrap text-center">
            <h3 className="reference-section-title sub-title">
              <span className="flourish">༺</span> Signature Combos & Specials <span className="flourish">༻</span>
            </h3>
          </div>

          <div className="spotlight-grid">
            {spotlightCombos.map((combo) => (
              <div
                key={combo.id}
                className="spotlight-card"
                onClick={() => onSelectService(combo.serviceTarget)}
              >
                <div className="spotlight-img-box">
                  <img src={combo.image} alt={combo.title} className="spotlight-img" />
                </div>
                <div className="spotlight-info">
                  <h4 className="spotlight-title">{combo.title}</h4>
                  <p className="spotlight-desc">{combo.description}</p>
                  <button
                    type="button"
                    className={`spotlight-pill ${combo.pillStyle}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectService(combo.serviceTarget);
                    }}
                  >
                    {combo.price}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 4-Item Quality Features Strip matching reference */}
        <div className="features-pill-bar">
          <div className="feature-item">
            <div className="feature-icon-box">
              <Gem size={22} className="feature-icon" />
            </div>
            <div className="feature-text">
              <h5 className="feature-title">Professional</h5>
              <p className="feature-desc">Experienced stylists with master skill.</p>
            </div>
          </div>

          <div className="feature-item">
            <div className="feature-icon-box">
              <Leaf size={22} className="feature-icon" />
            </div>
            <div className="feature-text">
              <h5 className="feature-title">Quality Products</h5>
              <p className="feature-desc">100% virgin hair & premium organic products.</p>
            </div>
          </div>

          <div className="feature-item">
            <div className="feature-icon-box">
              <Heart size={22} className="feature-icon" />
            </div>
            <div className="feature-text">
              <h5 className="feature-title">Clean & Safe</h5>
              <p className="feature-desc">Hygienic, tranquil environment for our queens.</p>
            </div>
          </div>

          <div className="feature-item">
            <div className="feature-icon-box">
              <Star size={22} className="feature-icon" />
            </div>
            <div className="feature-text">
              <h5 className="feature-title">Customer Satisfaction</h5>
              <p className="feature-desc">Your crown & confidence is our happiness.</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
