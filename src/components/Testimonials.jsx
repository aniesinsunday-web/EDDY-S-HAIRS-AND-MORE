import React from 'react';
import { Star, Quote, CheckCircle2 } from 'lucide-react';
import { TESTIMONIALS } from '../data/salonData';

export default function Testimonials() {
  return (
    <section id="testimonials" className="testimonials-section">
      <div className="container">
        
        {/* Section Header with Decorative Flourish */}
        <div className="section-title-wrap text-center">
          <h2 className="reference-section-title">
            <span className="flourish">༺</span> What Our Queens Say <span className="flourish">༻</span>
          </h2>
          <p className="reference-section-subtitle">
            Authentic reviews from clients who trust Eddy's Hairs & More with their most cherished beauty moments.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="testimonials-grid">
          {TESTIMONIALS.map((item) => (
            <div key={item.id} className="testimonial-card">
              <div className="testimonial-top">
                <div className="testimonial-stars">
                  {[...Array(item.rating)].map((_, i) => (
                    <Star key={i} size={16} fill="#d81b60" color="#d81b60" />
                  ))}
                </div>
                <Quote size={22} className="testimonial-quote-icon" />
              </div>

              <p className="testimonial-review">"{item.review}"</p>

              <div className="testimonial-author-box">
                <div className="author-avatar-badge">
                  {item.name.charAt(0)}
                </div>
                <div className="author-details">
                  <div className="author-name-row">
                    <span className="author-name">{item.name}</span>
                    <CheckCircle2 size={14} className="verified-icon" title="Verified Client" />
                  </div>
                  <span className="author-service">{item.service}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Rating summary callout */}
        <div className="rating-summary-strip">
          <div className="strip-stars">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={18} fill="#d81b60" color="#d81b60" />
            ))}
          </div>
          <span className="strip-text">
            Rated <strong>4.98 / 5.0</strong> based on 340+ client reviews on Instagram & Google
          </span>
        </div>

      </div>
    </section>
  );
}
