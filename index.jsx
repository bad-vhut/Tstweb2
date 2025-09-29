```jsx
import React, { useState, useEffect } from 'react';
import { Star, Shield, Award, Zap, Gift, CheckCircle, Clock, Users, Lock, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const App = () => {
  const [timeLeft, setTimeLeft] = useState({ hours: 2, minutes: 34, seconds: 12 });
  const [spins, setSpins] = useState(1);
  const [showWheel, setShowWheel] = useState(false);
  const [wheelResult, setWheelResult] = useState(null);
  const [isSpinning, setIsSpinning] = useState(false);

  // Countdown timer
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        }
        return prev;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const spinWheel = () => {
    if (spins > 0 && !isSpinning) {
      setIsSpinning(true);
      setSpins(prev => prev - 1);
      
      // Simulate wheel spin (3-5 seconds)
      setTimeout(() => {
        const prizes = ['$50 Amazon Gift Card', 'Free iPhone 15', '$100 Cash Bonus', 'Premium Subscription', 'Exclusive Access'];
        const randomPrize = prizes[Math.floor(Math.random() * prizes.length)];
        setWheelResult(randomPrize);
        setIsSpinning(false);
      }, 4000);
    }
  };

  const benefits = [
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Instant Access",
      description: "Get immediate access to your rewards within seconds"
    },
    {
      icon: <Gift className="w-8 h-8" />,
      title: "Premium Rewards",
      description: "Exclusive high-value gifts and cash bonuses"
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "100% Secure",
      description: "Bank-level encryption and privacy protection"
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: "Verified Results",
      description: "Join thousands of satisfied users worldwide"
    }
  ];

  const testimonials = [
    {
      name: "Sarah M.",
      rating: 5,
      text: "I got my $100 bonus in just 2 minutes! This is legit and amazing!",
      avatar: "https://placehold.co/60x60/6366f1/ffffff?text=SM"
    },
    {
      name: "Mike R.",
      rating: 5,
      text: "The iPhone I won changed my life. Fast, easy, and trustworthy!",
      avatar: "https://placehold.co/60x60/8b5cf6/ffffff?text=MR"
    },
    {
      name: "Jessica T.",
      rating: 5,
      text: "Best decision ever! The rewards are real and payouts are instant.",
      avatar: "https://placehold.co/60x60/06b6d4/ffffff?text=JT"
    }
  ];

  const faqs = [
    {
      question: "How do I claim my reward?",
      answer: "Simply click the 'Unlock My Reward' button and complete the quick verification process. Your reward will be delivered instantly!"
    },
    {
      question: "Is this really free?",
      answer: "Yes! There are no hidden fees or charges. Our partners sponsor these rewards to welcome new users."
    },
    {
      question: "How long does it take to receive my reward?",
      answer: "Most rewards are delivered instantly upon completion. Some physical items may take 3-5 business days to ship."
    },
    {
      question: "Is my information safe?",
      answer: "Absolutely. We use military-grade encryption and never share your personal information with third parties."
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
          <div className="absolute top-40 right-10 w-72 h-72 bg-cyan-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse delay-1000"></div>
          <div className="absolute bottom-20 left-1/2 w-72 h-72 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse delay-2000"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center lg:text-left"
            >
              <div className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-full text-sm font-medium mb-6">
                <Star className="w-4 h-4 mr-2" />
                LIMITED TIME OFFER • ENDS SOON!
              </div>
              
              <h1 className="text-5xl lg:text-7xl font-bold text-white mb-6 leading-tight">
                Unlock Your 
                <span className="bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent"> 
                  {" "}Exclusive Rewards
                </span>
              </h1>
              
              <p className="text-xl text-gray-300 mb-8 leading-relaxed">
                Join thousands of smart users who are claiming premium rewards, cash bonuses, and exclusive gifts. 
                Your next big win is just one click away!
              </p>

              {/* Urgency Timer */}
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 mb-8 border border-white/20">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center text-white">
                    <Clock className="w-5 h-5 mr-2" />
                    <span className="font-semibold">Offer Expires In:</span>
                  </div>
                  <div className="text-sm text-gray-300">Only 37 spots left!</div>
                </div>
                <div className="flex space-x-4">
                  <div className="flex-1 bg-white/20 rounded-xl p-4 text-center">
                    <div className="text-3xl font-bold text-white">{timeLeft.hours.toString().padStart(2, '0')}</div>
                    <div className="text-sm text-gray-300">Hours</div>
                  </div>
                  <div className="flex-1 bg-white/20 rounded-xl p-4 text-center">
                    <div className="text-3xl font-bold text-white">{timeLeft.minutes.toString().padStart(2, '0')}</div>
                    <div className="text-sm text-gray-300">Minutes</div>
                  </div>
                  <div className="flex-1 bg-white/20 rounded-xl p-4 text-center">
                    <div className="text-3xl font-bold text-white">{timeLeft.seconds.toString().padStart(2, '0')}</div>
                    <div className="text-sm text-gray-300">Seconds</div>
                  </div>
                </div>
              </div>

              {/* Main CTA Button */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full lg:w-auto bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-400 hover:to-purple-500 text-white font-bold py-5 px-12 rounded-2xl text-xl shadow-2xl shadow-cyan-500/25 transition-all duration-300 transform hover:shadow-cyan-400/40"
              >
                🔓 Unlock My Reward Now
              </motion.button>
            </motion.div>

            {/* Right Content - Interactive Wheel */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 border border-white/20">
                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold text-white mb-2">Spin to Win!</h3>
                  <p className="text-gray-300">You have {spins} spin{spins !== 1 ? 's' : ''} remaining</p>
                </div>
                
                <div className="relative w-64 h-64 mx-auto mb-6">
                  {wheelResult ? (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.5 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="bg-gradient-to-r from-green-500 to-emerald-600 rounded-2xl p-6 text-center"
                    >
                      <Award className="w-12 h-12 text-white mx-auto mb-3" />
                      <p className="text-white font-bold text-lg">You Won!</p>
                      <p className="text-white text-sm">{wheelResult}</p>
                    </motion.div>
                  ) : (
                    <motion.div
                      className="w-full h-full bg-gradient-to-br from-purple-600 to-pink-600 rounded-full flex items-center justify-center cursor-pointer"
                      onClick={spinWheel}
                      whileHover={{ scale: 1.05 }}
                      animate={isSpinning ? { rotate: 360 * 10 } : {}}
                      transition={isSpinning ? { duration: 4, ease: "easeOut" } : {}}
                    >
                      <div className="text-center">
                        <Gift className="w-12 h-12 text-white mx-auto mb-2" />
                        <span className="text-white font-bold">SPIN NOW</span>
                      </div>
                    </motion.div>
                  )}
                </div>

                {!wheelResult && (
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={spinWheel}
                    disabled={spins === 0 || isSpinning}
                    className="w-full bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-400 hover:to-emerald-500 disabled:from-gray-500 disabled:to-gray-600 text-white font-bold py-3 px-6 rounded-xl transition-all duration-300"
                  >
                    {isSpinning ? 'Spinning...' : spins > 0 ? 'Spin the Wheel' : 'No Spins Left'}
                  </motion.button>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Benefits Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
            Why Thousands Choose Us
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Experience the fastest, safest, and most rewarding platform trusted by users worldwide
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 hover:border-cyan-400/50 transition-all duration-300"
            >
              <div className="text-cyan-400 mb-4">
                {benefit.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{benefit.title}</h3>
              <p className="text-gray-300">{benefit.description}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Social Proof Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Testimonials */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold text-white mb-8">Real Success Stories</h2>
            <div className="space-y-6">
              {testimonials.map((testimonial, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.2 }}
                  viewport={{ once: true }}
                  className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20"
                >
                  <div className="flex items-center mb-4">
                    <img src={testimonial.avatar} alt={testimonial.name} className="w-12 h-12 rounded-full mr-4" />
                    <div>
                      <h4 className="text-white font-semibold">{testimonial.name}</h4>
                      <div className="flex text-yellow-400">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <Star key={i} className="w-5 h-5 fill-current" />
                        ))}
                      </div>
                    </div>
                  </div>
                  <p className="text-gray-300 italic">"{testimonial.text}"</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Trust Badges */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <div className="mb-8">
              <h3 className="text-2xl font-bold text-white mb-4">Trusted by Industry Leaders</h3>
              <div className="flex justify-center space-x-8 flex-wrap">
                {['Bank-Level Security', 'SSL Encrypted', 'PCI Compliant', 'GDPR Ready'].map((badge, index) => (
                  <div key={index} className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
                    <Lock className="w-8 h-8 text-cyan-400 mx-auto mb-2" />
                    <span className="text-white text-sm">{badge}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl p-8">
              <Users className="w-16 h-16 text-white mx-auto mb-4" />
              <h3 className="text-3xl font-bold text-white mb-2">50,000+</h3>
              <p className="text-white/80">Satisfied Users Worldwide</p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* FAQ Section */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-white mb-6">Frequently Asked Questions</h2>
          <p className="text-xl text-gray-300">Everything you need to know about claiming your rewards</p>
        </motion.div>

        <div className="space-y-6">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-semibold text-white">{faq.question}</h3>
                <ChevronRight className="w-6 h-6 text-cyan-400" />
              </div>
              <p className="text-gray-300 mt-4">{faq.answer}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Final CTA Section */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-cyan-500/20 to-purple-600/20 backdrop-blur-sm rounded-3xl p-12 border border-white/20"
        >
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to Claim Your Exclusive Reward?
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Don't miss out on this limited-time opportunity. Join thousands of satisfied users today!
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-400 hover:to-purple-500 text-white font-bold py-5 px-16 rounded-2xl text-xl shadow-2xl shadow-cyan-500/25 transition-all duration-300"
          >
            🎁 Get Instant Access Now
          </motion.button>
          <p className="text-gray-400 mt-4 text-sm">
            <CheckCircle className="w-4 h-4 inline mr-1" />
            100% Risk-Free • No Credit Card Required • Instant Delivery
          </p>
        </motion.div>
      </div>

      {/* Footer */}
      <footer className="border-t border-white/10 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-gray-400 text-sm mb-4">
              © 2024 PremiumRewards.com. All rights reserved.
            </p>
            <div className="flex flex-wrap justify-center gap-6 text-xs text-gray-500">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
              <a href="#" className="hover:text-white transition-colors">Contact Support</a>
            </div>
            <p className="text-gray-500 text-xs mt-6">
              This website is for entertainment purposes only. Rewards are subject to availability and terms.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
```
