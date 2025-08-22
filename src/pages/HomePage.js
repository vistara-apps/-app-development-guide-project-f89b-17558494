import React, { useEffect } from 'react';
import Hero from '../components/Hero';
import Features from '../components/Features';
import Testimonial from '../components/Testimonial';
import CallToAction from '../components/CallToAction';

const HomePage = () => {
  useEffect(() => {
    // Scroll to top when component mounts
    window.scrollTo(0, 0);
    
    // Set page title
    document.title = 'App Development Guide - Home';
  }, []);

  return (
    <div>
      <Hero />
      <Features />
      <Testimonial />
      <CallToAction />
    </div>
  );
};

export default HomePage;

