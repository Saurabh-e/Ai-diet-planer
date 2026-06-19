import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-inverse-surface text-inverse-on-surface py-xl mb-16 md:mb-0">
      <div className="max-w-container-max mx-auto px-gutter grid grid-cols-1 md:grid-cols-4 gap-xl">
        {/* Brand Section */}
        <div className="col-span-1 md:col-span-2">
          <div className="flex items-center gap-2 mb-md">
            <span className="text-primary-fixed text-3xl">🥗</span>
            <span className="font-headline-md text-headline-md font-bold text-white">NutriMind AI</span>
          </div>
          <p className="font-body-md text-body-md text-surface-variant max-w-sm">
            Empowering individuals through science-backed, AI-driven nutrition strategies 
            for a healthier, more vibrant life.
          </p>
        </div>

        {/* Product Links */}
        <div>
          <h5 className="font-label-caps text-label-caps mb-md text-primary-fixed">PRODUCT</h5>
          <ul className="space-y-sm text-surface-variant">
            <li>
              <a className="hover:text-white transition-colors" href="#/">
                How it works
              </a>
            </li>
            <li>
              <a className="hover:text-white transition-colors" href="#/">
                Pricing
              </a>
            </li>
            <li>
              <a className="hover:text-white transition-colors" href="#/">
                Reviews
              </a>
            </li>
          </ul>
        </div>

        {/* Support Links */}
        <div>
          <h5 className="font-label-caps text-label-caps mb-md text-primary-fixed">SUPPORT</h5>
          <ul className="space-y-sm text-surface-variant">
            <li>
              <a className="hover:text-white transition-colors" href="#/">
                Help Center
              </a>
            </li>
            <li>
              <a className="hover:text-white transition-colors" href="#/">
                Privacy Policy
              </a>
            </li>
            <li>
              <a className="hover:text-white transition-colors" href="#/">
                Terms of Service
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Copyright */}
      <div className="max-w-container-max mx-auto px-gutter mt-xl pt-lg border-t border-outline text-center text-surface-variant font-label-caps text-label-caps">
        © 2024 NUTRIMIND AI. ALL RIGHTS RESERVED.
      </div>
    </footer>
  );
};

export default Footer;
