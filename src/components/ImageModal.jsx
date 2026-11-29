import React, { useEffect } from 'react';
import { X, Calendar, Heart, Share2 } from 'lucide-react';

export default function ImageModal({ item, onClose, onBookStyle }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!item) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-container" onClick={(e) => e.stopPropagation()}>
        
        {/* Close button */}
        <button
          type="button"
          className="modal-close-btn"
          onClick={onClose}
          aria-label="Close modal"
        >
          <X size={22} />
        </button>

        <div className="modal-content-grid">
          <div className="modal-image-col">
            <img
              src={item.image}
              alt={item.title}
              className={`modal-img ${item.grayscale ? 'filter-bw' : ''}`}
            />
          </div>

          <div className="modal-details-col">
            <span className="modal-category-tag">{item.category}</span>
            <h3 className="modal-title">{item.title}</h3>
            <p className="modal-desc">{item.description}</p>

            <div className="modal-features-box">
              <p className="features-headline">Styling Highlights:</p>
              <ul className="modal-highlights-list">
                <li>Bespoke customized technique</li>
                <li>Tension-free, protective application</li>
                <li>Professional long-lasting finish</li>
              </ul>
            </div>

            <div className="modal-actions-box">
              <button
                type="button"
                className="btn btn-primary btn-block"
                onClick={() => {
                  onClose();
                  onBookStyle(item.title);
                }}
              >
                <Calendar size={18} />
                <span>Book This Look Now</span>
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
