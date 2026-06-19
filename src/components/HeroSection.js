import React from 'react';
import { useNavigate } from 'react-router-dom';

const HeroSection = () => {
  const navigate = useNavigate();

  const handleStartPlan = () => {
    document.getElementById('planner')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-[707px] flex items-center pt-xl">
      <div className="max-w-container-max mx-auto px-gutter grid lg:grid-cols-2 gap-xl items-center">
        {/* Left Content */}
        <div className="z-10 space-y-lg">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-fixed text-on-primary-fixed font-label-caps text-label-caps">
            <span>⚡</span>
            AI-POWERED NUTRITION
          </div>
          
          <h1 className="font-display-lg text-display-lg text-on-surface leading-tight">
            Your Personalized Path to{' '}
            <span className="text-primary">Peak Performance</span>
          </h1>
          
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-lg">
            Stop guessing what to eat. NutriMind AI creates medically-sound, flavor-forward diet 
            plans tailored to your unique biology and goals.
          </p>
          
          <div className="flex flex-wrap gap-md pt-md">
            <button
              onClick={handleStartPlan}
              className="bg-primary text-on-primary px-lg py-md rounded-xl font-headline-md text-headline-md hover:opacity-90 active:scale-95 transition-all shadow-lg flex items-center gap-2"
            >
              Start My Plan
              <span>→</span>
            </button>
            <button className="border border-primary text-primary px-lg py-md rounded-xl font-headline-md text-headline-md hover:bg-primary-fixed/20 transition-all">
              View Samples
            </button>
          </div>
        </div>

        {/* Right Image */}
        <div className="relative">
          <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-primary-fixed opacity-20 blur-3xl rounded-full"></div>
          
          <div className="relative rounded-3xl overflow-hidden aspect-square shadow-2xl">
            <img
              className="w-full h-full object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAnAuL6ffwqV81MlNcAYKNEn5iGokelA4NlzPKpNx5h6ohlq_IIjuyRw8D6GVl8DpewwiNcrHRnRw4lud6DyliydYXqzrEL4VZuV8DwhpwzYc1ZnHT-7bBPS8gPtRKGuzwfM2JDSvV5TQ-A13-93yQyemVSufNdnvvpYHW_mLll_JiPy92bZyxR7lhMV29mwpwznpfnrl1LDneBNFj6vJtR-64_uJz_Iu4YGgc6TfuL9sr_oiJaeNbIRCriaId33JT56Pd_Ldqgu6w"
              alt="Healthy Buddha Bowl"
            />
          </div>

          {/* Floating Card */}
          <div className="absolute -bottom-6 -left-6 glass-card p-md rounded-2xl flex items-center gap-md shadow-xl animate-bounce-slow">
            <div className="w-12 h-12 rounded-full bg-tertiary flex items-center justify-center text-on-tertiary">
              📈
            </div>
            <div>
              <p className="font-label-caps text-label-caps text-on-surface-variant">Daily Progress</p>
              <p className="font-headline-md text-headline-md text-on-surface">+12% Energy</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
