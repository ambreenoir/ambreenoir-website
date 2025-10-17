import React from 'react';
import { Sparkles, Send } from 'lucide-react';
import './CallToAction.css';

const CallToAction = () => {
  return (
    <section className="cta-section">
      <div className="cta-container">
        <div className="cta-glow-bg"></div>
        
        <div className="cta-content">
          <div className="cta-sparkle-top">
            <Sparkles size={32} />
          </div>

          <h2 className="cta-title serif-heading">
            Your First Question Is Free
          </h2>
          
          <p className="cta-description sans-body">
            Take the first step toward clarity and peace. 
            Ask your question and receive intuitive guidance — no strings attached.
          </p>

          <a 
            href="https://t.me/AmbreeNoir" 
            target="_blank" 
            rel="noopener noreferrer"
            className="cta-button"
          >
            <Sparkles size={20} />
            Ask Your First Question — Free
            <Send size={18} />
          </a>

          <p className="cta-note sans-body">
            Connect instantly via Telegram for your free reading
          </p>
        </div>
      </div>
    </section>
  );
};

export default CallToAction;