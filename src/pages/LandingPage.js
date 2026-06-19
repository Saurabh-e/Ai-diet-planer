import React from 'react';
import Header from '../components/Header';
import HeroSection from '../components/HeroSection';
import MultiStepForm from '../components/MultiStepForm';
import ValueGrid from '../components/ValueGrid';
import Footer from '../components/Footer';
import BottomNav from '../components/BottomNav';

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-background text-on-surface font-body-md">
      <Header />
      <main className="overflow-x-hidden">
        <HeroSection />
        <MultiStepForm />
        <ValueGrid />
      </main>
      <BottomNav />
      <Footer />
    </div>
  );
};

export default LandingPage;
