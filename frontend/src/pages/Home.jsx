import React from 'react';
import Hero from '../components/Hero';
import About from '../components/About';
import Services from '../components/Services';
import CallToAction from '../components/CallToAction';
import ContactForm from '../components/ContactForm';
import Footer from '../components/Footer';
import RoomBackground from '../components/RoomBackground';
import './Home.css';

const Home = () => {
  return (
    <div className="home-container">
      <Hero />
      <About />
      <Services />
      <CallToAction />
      <ContactForm />
      <Footer />
    </div>
  );
};

export default Home;