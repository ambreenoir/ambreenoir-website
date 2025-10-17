import React, { useState } from 'react';
import { Send, User, Mail, MessageSquare, Sparkles } from 'lucide-react';
import { useToast } from '../hooks/use-toast';
import './ContactForm.css';

const ContactForm = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    service: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Mock submission - will be connected to backend later
    setTimeout(() => {
      toast({
        title: "Message Sent!",
        description: "Your booking inquiry has been received. I'll connect with you soon.",
      });
      setFormData({ name: '', email: '', service: '', message: '' });
      setIsSubmitting(false);
    }, 1000);
  };

  return (
    <section className="contact-section" id="contact">
      <div className="contact-container">
        <div className="contact-header">
          <div className="section-label sans-body">
            <Sparkles size={16} />
            Book a Session
          </div>
          <h2 className="section-title serif-heading">
            Begin Your Spiritual Journey
          </h2>
          <p className="contact-subtitle sans-body">
            Fill out the form below to inquire about a reading or energy session. 
            I'll personally respond to guide you on your path.
          </p>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label sans-body">
                <User size={18} />
                Your Name
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="form-input"
                placeholder="Enter your name"
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label sans-body">
                <Mail size={18} />
                Email Address
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="form-input"
                placeholder="your@email.com"
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label sans-body">
              <Sparkles size={18} />
              Select a Service
            </label>
            <select
              name="service"
              value={formData.service}
              onChange={handleChange}
              className="form-select"
              required
            >
              <option value="">Choose a divine offering...</option>
              <option value="Energy Alignment Reading">Energy Alignment Reading - $45</option>
              <option value="Prophetic Word of Guidance">Prophetic Word of Guidance - $55</option>
              <option value="Aura & Chakra Illumination">Aura & Chakra Illumination - $65</option>
              <option value="Divine Feminine Activation">Divine Feminine Activation - $75</option>
              <option value="Twin Flame Reading">Twin Flame Reading - $65</option>
              <option value="Candle Energy Session">Candle Energy Session - $50</option>
            </select>
          </div>

          <div className="form-group">
            <label className="form-label sans-body">
              <MessageSquare size={18} />
              Your Message
            </label>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              className="form-textarea"
              placeholder="Share what brings you here today and what you hope to gain from our session..."
              rows="5"
              required
            ></textarea>
          </div>

          <button type="submit" className="form-submit" disabled={isSubmitting}>
            {isSubmitting ? (
              <>
                <div className="spinner"></div>
                Sending...
              </>
            ) : (
              <>
                <Send size={20} />
                Send Booking Inquiry
              </>
            )}
          </button>
        </form>
      </div>
    </section>
  );
};

export default ContactForm;