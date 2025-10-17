import React, { useEffect, useState } from 'react';
import { Sparkles, Moon, Heart } from 'lucide-react';
import './Hero.css';

const Hero = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section className="hero-section">
      <div className="hero-overlay"></div>
      
      {/* Floating Elements */}
      <div className="floating-elements">
        <div className="floating-sparkle sparkle-1">
          <Sparkles size={24} />
        </div>
        <div className="floating-sparkle sparkle-2">
          <Moon size={20} />
        </div>
        <div className="floating-sparkle sparkle-3">
          <Heart size={22} />
        </div>
      </div>

      <div className={`hero-content ${isVisible ? 'visible' : ''}`}>
        <div className="hero-text-container">
          <div className="hero-subtitle sans-body">
            <Sparkles size={16} className="inline-icon" />
            Ordained Prophetess & Empath
          </div>
          
          <h1 className="hero-title serif-heading">
            AmbreéNoir
          </h1>
          
          <div className="hero-tagline serif-heading">
            Divine Energy. Feminine Power. Spiritual Alignment.
          </div>
          
          <p className="hero-description sans-body">
            Step into a sacred space where intuitive wisdom meets divine healing. 
            Reconnect with your inner peace, awaken your confidence, and align with your true energy.
          </p>
          
          <div className="hero-buttons">
            <a href="#services" className="btn-primary">
              Explore Services
            </a>
            <a href="https://t.me/AmbreeNoir" target="_blank" rel="noopener noreferrer" className="btn-secondary">
              <Sparkles size={18} />
              Ask Your First Divine Insight — Free
            </a>
          </div>
        </div>

        <div className="hero-image-container">
          <div className="image-glow"></div>
          <div className="hero-image-frame">
            <img 
              src="https://customer-assets.emergentagent.com/job_mystic-ambree/artifacts/t35yvkwb_A1F3526C-52A3-4057-97C0-5FEEDBD0CA26.png" 
              alt="AmbreéNoir - Spiritual Guide"
              className="hero-image"
            />
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="scroll-indicator">
        <div className="scroll-line"></div>
      </div>
    </section>
  );
};

export default Hero;