import React from 'react';
import { Heart, Sparkles, Crown } from 'lucide-react';
import './About.css';

const About = () => {
  return (
    <section className="about-section" id="about">
      <div className="about-container">
        <div className="about-image-side">
          <div className="about-image-wrapper">
            <div className="about-glow"></div>
            <img 
              src="https://customer-assets.emergentagent.com/job_mystic-ambree/artifacts/zr8orkts_IMG_1702.jpeg"
              alt="AmbreéNoir in meditation"
              className="about-image"
            />
            <div className="about-decoration">
              <Sparkles size={28} />
            </div>
          </div>
        </div>

        <div className="about-content">
          <div className="section-label sans-body">
            <Heart size={16} />
            About Me
          </div>
          
          <h2 className="section-title serif-heading">
            Your Guide to Inner Peace & Divine Alignment
          </h2>

          <div className="about-text sans-body">
            <p>
              I am <strong>AmbreéNoir</strong>, an ordained prophetess and empath dedicated to 
              helping souls reconnect with their inner peace, awaken divine confidence, 
              and align with their true spiritual energy.
            </p>

            <p>
              Through intuitive readings, energy alignment, and prophetic guidance, 
              I create a sacred space where healing begins. My gift is to see beyond the 
              surface—to illuminate the path your soul is calling you to walk.
            </p>

            <p>
              Whether you seek clarity in love, purpose in your journey, or healing from 
              past wounds, I am here to channel divine wisdom and feminine power that 
              will transform your life.
            </p>
          </div>

          <div className="about-features">
            <div className="feature-item">
              <div className="feature-icon">
                <Heart size={24} />
              </div>
              <div>
                <h4 className="serif-heading">Empath & Intuitive</h4>
                <p className="sans-body">Deeply attuned to energy and emotion</p>
              </div>
            </div>

            <div className="feature-item">
              <div className="feature-icon">
                <Crown size={24} />
              </div>
              <div>
                <h4 className="serif-heading">Ordained Prophetess</h4>
                <p className="sans-body">Channeling divine messages and guidance</p>
              </div>
            </div>

            <div className="feature-item">
              <div className="feature-icon">
                <Sparkles size={24} />
              </div>
              <div>
                <h4 className="serif-heading">Divine Feminine Healer</h4>
                <p className="sans-body">Activating your sacred power and alignment</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;