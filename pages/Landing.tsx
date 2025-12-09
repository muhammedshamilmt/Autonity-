import React from 'react';
import Hero from '../components/Hero';
import LogoTicker from '../components/LogoTicker';
import Features from '../components/Features';
import ProductShowcase from '../components/ProductShowcase';
import BentoGrid from '../components/BentoGrid';
import IntegrationsSection from '../components/Integrations';
import Testimonials from '../components/Testimonials';
import CallToAction from '../components/CallToAction';

const Landing: React.FC = () => {
  return (
    <>
      <Hero />
      <LogoTicker />
      <Features />
      <ProductShowcase />
      <BentoGrid />
      <Testimonials />
      <IntegrationsSection />
    </>
  );
};

export default Landing;