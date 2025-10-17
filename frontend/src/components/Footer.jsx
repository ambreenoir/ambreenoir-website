import React from 'react';
import { Heart, Send, Mail, MapPin } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer-section">
      <div className="footer-container">
        <div className="footer-content">
          {/* Brand Column */}
          <div className="footer-brand">
            <h3 className="footer-logo serif-heading">AmbreéNoir</h3>
            <p className="footer-tagline sans-body">
              Divine Energy. Feminine Power. Spiritual Alignment.
            </p>
            <p className="footer-description sans-body">
              Ordained prophetess and empath guiding souls to inner peace, 
              divine confidence, and true spiritual alignment.
            </p>
          </div>

          {/* Quick Links */}
          <div className="footer-links">
            <h4 className="footer-heading serif-heading">Navigate</h4>
            <ul className="footer-menu">
              <li><a href="#about" className="footer-link sans-body">About</a></li>
              <li><a href="#services" className="footer-link sans-body">Services</a></li>
              <li><a href="#contact" className="footer-link sans-body">Book Session</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="footer-contact">
            <h4 className="footer-heading serif-heading">Connect</h4>
            <div className="footer-contact-list">
              <a href="https://t.me/AmbreeNoir" target="_blank" rel="noopener noreferrer" className="contact-item">
                <Send size={18} />
                <span className="sans-body">Telegram: @AmbreeNoir</span>
              </a>
              <a href="mailto:divine@ambreenoir.com" className="contact-item">
                <Mail size={18} />
                <span className="sans-body">divine@ambreenoir.com</span>
              </a>
              <div className="contact-item">
                <MapPin size={18} />
                <span className="sans-body">Chicago, IL</span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="footer-bottom">
          <div className="footer-divider"></div>
          <div className="footer-copyright">
            <p className="sans-body">
              © {currentYear} AmbreéNoir. All rights reserved. 
              <span className="heart-icon"><Heart size={14} /></span>
            </p>
            <p className="footer-website sans-body">
              <a href="https://ambreenoir.com" target="_blank" rel="noopener noreferrer">
                AmbreeNoir.com
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;