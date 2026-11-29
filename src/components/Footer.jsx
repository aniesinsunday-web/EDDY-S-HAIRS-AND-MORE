import React from 'react';
import { Phone, MapPin, Clock, Calendar } from 'lucide-react';
import { SALON_INFO } from '../data/salonData';

// Clean SVG Icons for Social & WhatsApp
const WhatsAppIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
    <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
  </svg>
);

const InstagramIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
  </svg>
);

export default function Footer({ onNavigate }) {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="contact" className="reference-footer">
      <div className="container">
        <div className="footer-three-col-grid">
          
          {/* Column 1: Contact Us matching reference */}
          <div className="footer-section-col">
            <h4 className="footer-heading">Contact Us</h4>
            <ul className="footer-contact-items">
              <li>
                <span className="contact-icon-bubble"><Phone size={16} /></span>
                <a href={`tel:${SALON_INFO.phone}`}>{SALON_INFO.phone}</a>
              </li>
              <li>
                <span className="contact-icon-bubble whatsapp"><WhatsAppIcon /></span>
                <a href={`https://wa.me/${SALON_INFO.whatsapp}`} target="_blank" rel="noopener noreferrer">
                  {SALON_INFO.phone}
                </a>
              </li>
              <li>
                <span className="contact-icon-bubble"><MapPin size={16} /></span>
                <span>{SALON_INFO.address}</span>
              </li>
              <li>
                <span className="contact-icon-bubble"><InstagramIcon /></span>
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
                  {SALON_INFO.socials.instagram}
                </a>
              </li>
            </ul>
          </div>

          {/* Column 2: Opening Hours matching reference */}
          <div className="footer-section-col">
            <h4 className="footer-heading">Opening Hours</h4>
            <div className="hours-block">
              <div className="hours-clock-icon">
                <Clock size={36} />
              </div>
              <div className="hours-details">
                <div className="hours-entry">
                  <span className="hours-day">Monday – Saturday</span>
                  <span className="hours-time">8:00 AM – 8:00 PM</span>
                </div>
                <div className="hours-entry">
                  <span className="hours-day">Sunday</span>
                  <span className="hours-time">Closed</span>
                </div>
              </div>
            </div>
          </div>

          {/* Column 3: The iconic Book Your Appointment purple card from reference */}
          <div className="footer-section-col">
            <div className="book-callout-card">
              <h4 className="callout-card-title">Book Your Appointment</h4>
              <p className="callout-card-text">
                Get your perfect look by booking your appointment now.
              </p>
              <button
                type="button"
                className="btn btn-callout-book"
                onClick={() => onNavigate('#booking')}
              >
                <span>Book Now</span>
                <Calendar size={17} className="callout-calendar-icon" />
              </button>
            </div>
          </div>

        </div>
      </div>

      {/* Deep purple bottom copyright strip matching reference */}
      <div className="reference-bottom-bar">
        <p className="reference-copyright-text">
          © {currentYear} {SALON_INFO.name}. All Rights Reserved. 💗
        </p>
      </div>
    </footer>
  );
}
