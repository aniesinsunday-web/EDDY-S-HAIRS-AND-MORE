import React, { useState } from 'react';
import { Sparkles, Maximize2, Heart, Calendar } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/salonData';

export default function Gallery({ onSelectImage, onBookStyle }) {
  const [filter, setFilter] = useState('All');
  const [likedItems, setLikedItems] = useState({});

  const filterTabs = ['All', 'Styling', 'Braids', 'Wigs', 'Makeup', 'Nails'];

  const filteredItems = filter === 'All'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter(item => item.category.toLowerCase() === filter.toLowerCase());

  const toggleLike = (e, id) => {
    e.stopPropagation();
    setLikedItems(prev => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section id="gallery" className="gallery-section">
      <div className="container">
        
        {/* Section Header with Decorative Flourish */}
        <div className="section-title-wrap text-center">
          <h2 className="reference-section-title">
            <span className="flourish">༺</span> Client Lookbook & Gallery <span className="flourish">༻</span>
          </h2>
          <p className="reference-section-subtitle">
            Explore our real client transformations: custom lace melts, creative braids, radiant glam, and chic manicures.
          </p>
        </div>

        {/* Gallery Filter Tabs matching reference pill style */}
        <div className="gallery-filter-tabs">
          {filterTabs.map((tab) => (
            <button
              key={tab}
              type="button"
              className={`filter-tab-btn ${filter === tab ? 'active' : ''}`}
              onClick={() => setFilter(tab)}
            >
              {tab === 'All' && <Sparkles size={13} className="tab-icon" />}
              <span>{tab}</span>
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="gallery-grid">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="gallery-card"
              onClick={() => onSelectImage(item)}
            >
              <div className="gallery-image-box">
                <img
                  src={item.image}
                  alt={item.title}
                  className={`gallery-img ${item.grayscale ? 'filter-bw' : ''}`}
                  loading="lazy"
                />
                
                {/* Overlay on hover */}
                <div className="gallery-overlay">
                  <span className="gallery-category-tag">{item.category}</span>
                  
                  <div className="gallery-overlay-center">
                    <button
                      type="button"
                      className="zoom-btn"
                      title="Enlarge photo"
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectImage(item);
                      }}
                    >
                      <Maximize2 size={18} />
                    </button>
                  </div>

                  <div className="gallery-overlay-bottom">
                    <h4 className="gallery-item-title">{item.title}</h4>
                    <p className="gallery-item-desc">{item.description}</p>
                    
                    <button
                      type="button"
                      className="btn-book-style"
                      onClick={(e) => {
                        e.stopPropagation();
                        onBookStyle(item.title);
                      }}
                    >
                      <Calendar size={13} />
                      <span>Book this style</span>
                    </button>
                  </div>
                </div>

                {/* Heart Button */}
                <button
                  type="button"
                  className={`gallery-like-btn ${likedItems[item.id] ? 'liked' : ''}`}
                  onClick={(e) => toggleLike(e, item.id)}
                  title="Like this style"
                >
                  <Heart
                    size={16}
                    fill={likedItems[item.id] ? '#d81b60' : 'none'}
                    color={likedItems[item.id] ? '#d81b60' : '#ffffff'}
                  />
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
