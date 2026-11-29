import React from 'react';
import { Award, Clock, HeartHandshake, Scissors, Check, Sparkles } from 'lucide-react';
import { SALON_INFO } from '../data/salonData';

export default function About({ onBookClick }) {
  const values = [
    {
      icon: <Scissors size={22} />,
      title: "Master Hair Artistry",
      description: "Our certified stylists master delicate lace melting, seamless blending, and scalp-healthy protective braids with precision."
    },
    {
      icon: <Award size={22} />,
      title: "100% Premium Products",
      description: "We use only salon-grade organic oils, thermal protectants, and top-tier virgin hair bundles."
    },
    {
      icon: <HeartHandshake size={22} />,
      title: "Customized Consultations",
      description: "Every crown is unique. We listen closely to your hair goals, lifestyle, and preferences before touching a single strand."
    },
    {
      icon: <Clock size={22} />,
      title: "Relaxing Luxury Experience",
      description: "Enjoy complimentary refreshments, soothing melodies, and private styling suites designed for ultimate comfort."
    }
  ];

  return (
    <section id="about" className="about-section">
      <div className="container">
        
        {/* Section Header with Decorative Flourish */}
        <div className="section-title-wrap text-center">
          <h2 className="reference-section-title">
            <span className="flourish">༺</span> About Our Sanctuary <span className="flourish">༻</span>
          </h2>
          <p className="reference-section-subtitle">
            Where your natural beauty is celebrated and every crown is treated with royal precision.
          </p>
        </div>

        {/* Story Grid */}
        <div className="about-grid">
          
          {/* Left Column: Visual & Stylist Card */}
          <div className="about-visual">
            <div className="about-img-box">
              <img
                src="/IMG-20261122-WA0064.jpg"
                alt="Eddy's Hairs & More Artistry"
                className="about-primary-img"
              />
              <div className="about-badge-card">
                <div className="badge-icon-wrap">
                  <Sparkles size={18} />
                </div>
                <div>
                  <h4 className="badge-card-title">10+ Years of Artistry</h4>
                  <p className="badge-card-desc">Bespoke Salon Excellence</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Mission & Highlights */}
          <div className="about-content">
            <h3 className="about-heading">
              Crafting Confidence, <span className="text-pink">One Strand</span> at a Time
            </h3>
            
            <p className="about-text">
              At <strong>{SALON_INFO.name}</strong>, we believe that your hair is the crown you never take off. 
              Whether you are coming in for a clean silk press, intricate knotless braids for your vacation, 
              an immaculate HD lace frontal installation, a head-turning glam makeup session, or relaxing pedicure pampering, 
              we treat every appointment as a personalized work of art.
            </p>

            <p className="about-text">
              Our priority goes beyond temporary styling — we nurture scalp health, celebrate diverse textures, 
              and provide an uplifting environment where you can unwind, recharge, and leave feeling royalty-ready.
            </p>

            {/* Checklist */}
            <div className="about-checklist">
              <div className="check-item">
                <Check className="check-icon" size={17} />
                <span>Certified & passionate hair artisans</span>
              </div>
              <div className="check-item">
                <Check className="check-icon" size={17} />
                <span>Zero tension braiding techniques</span>
              </div>
              <div className="check-item">
                <Check className="check-icon" size={17} />
                <span>Flawless undetectable lace customization</span>
              </div>
              <div className="check-item">
                <Check className="check-icon" size={17} />
                <span>Sanitized, tranquil spa environment</span>
              </div>
            </div>

            <div className="about-cta">
              <button
                type="button"
                className="btn btn-primary"
                onClick={onBookClick}
              >
                <span>Experience Eddy's</span>
              </button>
            </div>
          </div>

        </div>

        {/* 4 Pillars Grid */}
        <div className="values-grid">
          {values.map((v, idx) => (
            <div key={idx} className="value-card">
              <div className="value-icon-box">{v.icon}</div>
              <h4 className="value-title">{v.title}</h4>
              <p className="value-desc">{v.description}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
