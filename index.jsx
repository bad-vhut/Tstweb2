// Premium CPA Marketing Landing Page Component
// Environment: React 18+, Tailwind CSS
// Props: countdownTime (in seconds), customConfig (for copy/colors)
// Sticky CTA enabled by default on mobile, countdown configurable via countdownTime prop

import React, { useState, useEffect, useRef } from 'react';
import PropTypes from 'prop-types';

// Configuration object for easy customization
const DEFAULT_CONFIG = {
  headline: "Unlock Your Exclusive Reward Now!",
  subheadline: "Join thousands who've already claimed their premium reward. Limited time offer.",
  ctaText: "Claim Your Reward",
  benefits: [
    { icon: "🎁", text: "Instant access" },
    { icon: "🔒", text: "Secure delivery" },
    { icon: "⚡", text: "Lightning fast" }
  ],
  trustBadges: ["Trusted by 25,000+", "Secure", "Instant Delivery"],
  testimonials: [
    { name: "Sarah K.", text: "Got my reward in seconds! Highly recommend." },
    { name: "Mike T.", text: "Legit and fast. Worth every penny." },
    { name: "Jenny L.", text: "Amazing service, will use again!" }
  ],
  metrics: {
    rewardsClaimed: 12489,
    happyUsers: 25489,
    avgTime: 42
  },
  colors: {
    primary: "from-purple-600 to-indigo-700",
    secondary: "from-cyan-500 to-blue-500",
    accent: "from-pink-500 to-orange-500"
  }
};

const PremiumCPALanding = ({ countdownTime = 3600, customConfig = {} }) => {
  const config = { ...DEFAULT_CONFIG, ...customConfig };
  const [timeLeft, setTimeLeft] = useState(countdownTime);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [claimStep, setClaimStep] = useState(0);
  const [isLowStock, setIsLowStock] = useState(false);
  const testimonialInterval = useRef(null);

  // Countdown timer effect
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Low stock indicator (randomly activates after 30% of time has passed)
  useEffect(() => {
    const totalTime = countdownTime;
    const threshold = Math.floor(totalTime * 0.7);
    
    if (timeLeft < threshold && Math.random() > 0.7) {
      setIsLowStock(true);
    }
  }, [timeLeft, countdownTime]);

  // Testimonial carousel auto-rotate
  useEffect(() => {
    testimonialInterval.current = setInterval(() => {
      setCurrentTestimonial(prev => (prev + 1) % config.testimonials.length);
    }, 5000);

    return () => {
      if (testimonialInterval.current) {
        clearInterval(testimonialInterval.current);
      }
    };
  }, [config.testimonials.length]);

  // Format time for display
  const formatTime = (seconds) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // Handle CTA click
  const handleCTAClick = () => {
    setIsModalOpen(true);
    setClaimStep(0);
  };

  // Handle modal progression
  const handleModalNext = () => {
    if (claimStep < 3) {
      setClaimStep(prev => prev + 1);
    } else {
      setIsModalOpen(false);
    }
  };

  // Counter animation effect
  const AnimatedCounter = ({ target, label }) => {
    const [count, setCount] = useState(0);
    const ref = useRef(null);

    useEffect(() => {
      let start = 0;
      const duration = 2000;
      const increment = target / (duration / 16);
      
      const animate = () => {
        start += increment;
        if (start < target) {
          setCount(Math.floor(start));
          requestAnimationFrame(animate);
        } else {
          setCount(target);
        }
      };
      
      animate();
    }, [target]);

    return (
      <div className="text-center p-4">
        <div className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
          {count.toLocaleString()}
        </div>
        <div className="text-sm md:text-base text-gray-300">{label}</div>
      </div>
    );
  };

  // Testimonial component
  const TestimonialCard = ({ testimonial, isActive }) => (
    <div 
      className={`p-6 rounded-xl bg-gray-800/50 backdrop-blur-sm border border-gray-700 transition-all duration-500 ${
        isActive ? 'opacity-100 translate-x-0' : 'opacity-0 absolute'
      }`}
    >
      <div className="flex items-center mb-4">
        <div className="w-10 h-10 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 flex items-center justify-center text-white font-bold mr-3">
          {testimonial.name.charAt(0)}
        </div>
        <h4 className="font-bold text-white">{testimonial.name}</h4>
      </div>
      <p className="text-gray-300 italic">"{testimonial.text}"</p>
    </div>
  );

  // Modal component
  const ClaimModal = () => (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
      <div className="bg-gray-900 rounded-2xl border border-gray-700 max-w-md w-full overflow-hidden">
        <div className="p-6">
          <div className="text-center mb-6">
            {claimStep === 0 && (
              <div className="animate-bounce">
                <div className="w-16 h-16 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-white">Reward Claimed!</h3>
                <p className="text-gray-400 mt-2">Your reward is ready</p>
              </div>
            )}
            
            {claimStep > 0 && claimStep < 3 && (
              <>
                <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-white">Processing Reward</h3>
              </>
            )}
            
            {claimStep === 3 && (
              <div className="animate-pulse">
                <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-white">All Done!</h3>
                <p className="text-gray-400 mt-2">Your reward has been processed</p>
              </div>
            )}
          </div>
          
          <div className="mb-6">
            <div className="w-full bg-gray-700 rounded-full h-2.5">
              <div 
                className="bg-gradient-to-r from-cyan-500 to-blue-500 h-2.5 rounded-full transition-all duration-500" 
                style={{ width: `${(claimStep / 3) * 100}%` }}
              ></div>
            </div>
            <div className="flex justify-between text-xs text-gray-400 mt-2">
              <span>Claiming</span>
              <span>Verifying</span>
              <span>Delivering</span>
            </div>
          </div>
          
          {claimStep === 0 && (
            <div className="bg-gray-800/50 p-4 rounded-lg mb-6">
              <p className="text-sm text-gray-300 mb-2">Next steps:</p>
              <ol className="list-decimal list-inside text-sm text-gray-300 space-y-1">
                <li>Share your unique link</li>
                <li>Earn when others claim</li>
                <li>Get your reward</li>
              </ol>
            </div>
          )}
          
          <button
            onClick={handleModalNext}
            className="w-full py-3 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-lg font-bold text-white hover:opacity-90 transition-opacity"
          >
            {claimStep < 3 ? 'Continue' : 'Finish'}
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-950 text-white overflow-x-hidden">
      {/* Sticky Header */}
      <header className="sticky top-0 z-40 bg-gray-900/90 backdrop-blur-sm border-b border-gray-800">
        <div className="container mx-auto px-4 py-3 flex justify-between items-center">
          <div className="flex items-center">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-500 flex items-center justify-center font-bold text-lg">
              R
            </div>
            <span className="ml-2 font-bold text-xl">RewardHub</span>
          </div>
          <div className="flex space-x-2">
            <div className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-green-400" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-blue-400" viewBox="0 0 20 20" fill="currentColor">
                <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd" />
              </svg>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-12 md:py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-900/20 to-blue-900/20 z-0"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-extrabold mb-4 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              {config.headline}
            </h1>
            <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto">
              {config.subheadline}
            </p>
            
            {/* Mockup Area */}
            <div className="relative mx-auto max-w-md h-64 md:h-80 mb-12">
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-blue-500/10 rounded-2xl backdrop-blur-sm border border-gray-700 flex items-center justify-center">
                <div className="relative">
                  <div className="w-48 h-48 md:w-64 md:h-64 rounded-full bg-gradient-to-r from-cyan-500/20 to-blue-500/20 flex items-center justify-center">
                    <div className="w-32 h-32 md:w-48 md:h-48 rounded-full bg-gradient-to-r from-cyan-500/30 to-blue-500/30 flex items-center justify-center">
                      <div className="w-20 h-20 md:w-32 md:h-32 rounded-full bg-gradient-to-r from-cyan-500/40 to-blue-500/40 flex items-center justify-center">
                        <div className="text-4xl md:text-6xl">🎁</div>
                      </div>
                    </div>
                  </div>
                  <div className="absolute -top-4 -right-4 animate-pulse">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-r from-pink-500 to-orange-500"></div>
                  </div>
                  <div className="absolute -bottom-4 -left-4 animate-pulse delay-300">
                    <div className="w-6 h-6 rounded-full bg-gradient-to-r from-purple-500 to-pink-500"></div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* CTA Button - Sticky on Mobile */}
            <div className="sticky bottom-0 md:static z-30">
              <button
                onClick={handleCTAClick}
                className="w-full md:w-auto py-5 px-10 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-bold text-xl s
