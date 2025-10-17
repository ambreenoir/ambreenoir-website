import React from 'react';
import { Sparkles, Heart, Eye, Flame, Users, Flame as Candle } from 'lucide-react';
import './Services.css';

const servicesData = [
  {
    id: 1,
    title: 'Energy Balance Reading',
    price: '$45',
    description: 'Reconnect with your energy flow and release what's holding you back.',
    icon: Sparkles,
    color: 'rose'
  },
  {
    id: 2,
    title: 'Intuitive Guidance Session',
    price: '$55',
    description: 'Receive clear insight and direction for your personal journey.',
    icon: Eye,
    color: 'gold'
  },
  {
    id: 3,
    title: 'Aura & Energy Reading',
    price: '$65',
    description: 'Understand your energy and find balance within yourself.',
    icon: Heart,
    color: 'blush'
  },
  {
    id: 4,
    title: 'Confidence & Empowerment',
    price: '$75',
    description: 'Step into your power and embrace who you're meant to be.',
    icon: Flame,
    color: 'rose'
  },
  {
    id: 5,
    title: 'Relationship Clarity',
    price: '$65',
    description: 'Gain understanding about your connections and soul bonds.',
    icon: Users,
    color: 'gold'
  },
  {
    id: 6,
    title: 'Intention Setting Session',
    price: '$50',
    description: 'Focused energy work to manifest your goals and desires.',
    icon: Candle,
    color: 'blush'
  }
];

const Services = () => {
  return (
    <section className="services-section" id="services">
      <div className="services-container">
        <div className="services-header">
          <div className="section-label sans-body">
            <Sparkles size={16} />
            Divine Offerings
          </div>
          <h2 className="section-title serif-heading">
            Sacred Services for Your Spiritual Journey
          </h2>
          <p className="services-subtitle sans-body">
            Each session is a personalized experience designed to bring clarity, 
            healing, and divine alignment to your life.
          </p>
        </div>

        <div className="services-grid">
          {servicesData.map((service, index) => {
            const Icon = service.icon;
            return (
              <div 
                key={service.id} 
                className={`service-card service-${service.color}`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="service-icon-wrapper">
                  <Icon size={28} className="service-icon" />
                </div>
                
                <h3 className="service-title serif-heading">{service.title}</h3>
                <div className="service-price sans-body">{service.price}</div>
                <p className="service-description sans-body">{service.description}</p>
                
                <a href="#contact" className="service-button">
                  Book Session
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;