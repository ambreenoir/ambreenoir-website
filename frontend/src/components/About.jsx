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
            A Guide to Inner Balance & Clarity
          </h2>

          <div className="about-text sans-body">
            <p>
              I'm <strong>AmbreéNoir</strong>, an intuitive guide and energy reader here to 
              help you reconnect with your inner peace, build confidence from within, 
              and find balance in your energy.
            </p>

            <p>
              Through gentle readings and energy work, I create a calm space where healing 
              can begin. My gift is seeing what's beneath the surface—helping you understand 
              the path that feels right for you.
            </p>

            <p>
              Whether you're seeking clarity in relationships, direction in your life, or 
              healing from the past, I'm here to offer intuitive guidance and support that 
              feels personal and empowering.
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