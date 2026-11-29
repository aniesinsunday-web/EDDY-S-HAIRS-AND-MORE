import React, { useState, useEffect } from 'react';
import { Sparkles, Menu, X, Calendar } from 'lucide-react';
import { SALON_INFO } from '../data/salonData';

export default function Navbar({ onBookNowClick }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home', active: true },
    { name: 'Services', href: '#services' },
    { name: 'About Us', href: '#about' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Prices', href: '#services' },
    { name: 'Contact', href: '#contact' },
  ];

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      const navHeight = 75;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navHeight;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <header className={`navbar-header ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container nav-container">
        
        {/* Brand Logo in the reference style */}
        <a href="#home" className="brand-logo" onClick={(e) => handleLinkClick(e, '#home')}>
          <div className="logo-script-wrap">
            <span className="logo-script-text">Eddy's</span>
            <span className="logo-sub-text">HAIRS & MORE</span>
          </div>
          <div className="logo-silhouette-badge">
            <Sparkles size={16} className="logo-sparkle" />
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="desktop-nav">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={`nav-link ${link.active ? 'active-link' : ''}`}
              onClick={(e) => handleLinkClick(e, link.href)}
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Action Button: Pill Magenta */}
        <div className="nav-actions">
          <button
            type="button"
            className="btn btn-primary btn-nav-book"
            onClick={onBookNowClick}
          >
            <span>Book Appointment</span>
          </button>

          {/* Mobile Menu Button */}
          <button
            type="button"
            className="mobile-toggle-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="mobile-menu-drawer">
          <nav className="mobile-nav-links">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="mobile-nav-link"
                onClick={(e) => handleLinkClick(e, link.href)}
              >
                {link.name}
              </a>
            ))}
            <div className="mobile-menu-footer">
              <button
                type="button"
                className="btn btn-primary btn-block"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onBookNowClick();
                }}
              >
                <Calendar size={18} />
                <span>Book Appointment</span>
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
