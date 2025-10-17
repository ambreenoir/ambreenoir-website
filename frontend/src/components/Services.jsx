import React from 'react';
import { Sparkles, Heart, Eye, Flame, Users, Flame as Candle } from 'lucide-react';
import './Services.css';

const servicesData = [
  {
    id: 1,
    title: 'Energy Alignment Reading',
    price: '$45',
    description: 'Realign your spiritual energy and remove blockages preventing your flow.',
    icon: Sparkles,
    color: 'rose'
  },
  {
    id: 2,
    title: 'Prophetic Word of Guidance',
    price: '$55',
    description: 'Receive divine messages and prophetic insight for your life path.',
    icon: Eye,
    color: 'gold'
  },
  {
    id: 3,
    title: 'Aura & Chakra Illumination',
    price: '$65',
    description: 'Discover your aura colors and balance your chakra centers for harmony.',
    icon: Heart,
    color: 'blush'
  },
  {
    id: 4,
    title: 'Divine Feminine Activation',
    price: '$75',
    description: 'Awaken your sacred feminine power and step into your divine confidence.',
    icon: Flame,
    color: 'rose'
  },
  {
    id: 5,
    title: 'Twin Flame Reading',
    price: '$65',
    description: 'Gain clarity on your twin flame journey and soul connection.',
    icon: Users,
    color: 'gold'
  },
  {
    id: 6,
    title: 'Candle Energy Session',
    price: '$50',
    description: 'Manifestation through sacred candle work and energy infusion.',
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