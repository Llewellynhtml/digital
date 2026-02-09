import React from 'react';
import SectionWrapper from './SectionWrapper';
import { Check, Star, ShieldCheck, Zap } from 'lucide-react';
import CTAButton from './CTAButton';

const Hero: React.FC = () => {
  // Simple plus pattern SVG data URI
  const bgPattern = `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`;

  return (
    <div className="bg-brand-orange pb-12 relative overflow-hidden" style={{ backgroundImage: bgPattern }}>
      {/* Dynamic Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-brand-orange/40 to-brand-orange pointer-events-none"></div>
      
      {/* Radial glow effect behind text */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-brand-yellow/30 blur-[120px] rounded-full pointer-events-none"></div>

      <SectionWrapper>
        <div className="flex flex-col items-center text-center pt-8 md:pt-12 relative z-10">
          
          {/* Main Headline */}
          <h1 className="font-heading font-black text-4xl md:text-6xl lg:text-7xl leading-[1.1] text-white mb-6 drop-shadow-xl max-w-5xl">
            Build & Sell Your First <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-yellow to-white filter drop-shadow-sm">Digital Product</span> — Even If You’re Starting From Zero
          </h1>

          {/* Subheadline */}
          <h2 className="font-sans text-lg md:text-2xl lg:text-3xl text-white/95 font-medium max-w-4xl mb-4 leading-relaxed drop-shadow-md">
            A practical, beginner-friendly masterclass that shows you how to go from idea → product → first sale, without ads expertise, tech overwhelm, or guesswork.
          </h2>

          {/* Credibility Line */}
          <p className="font-sans text-sm md:text-base text-white/80 font-semibold max-w-3xl mb-10 italic">
            Built by a performance marketer with an Economics background who tests everything with real money — not theory.
          </p>

          {/* Bullet Points - Benefit Driven */}
          <div className="bg-black/20 backdrop-blur-sm rounded-2xl p-6 md:p-8 border border-white/10 max-w-4xl w-full text-left mx-auto mb-12 shadow-2xl transform hover:scale-[1.01] transition-transform duration-300">
            <div className="grid md:grid-cols-2 gap-4 md:gap-y-6">
              {[
                "Turn simple ideas into recurring revenue on autopilot.",
                "Skip the tech headaches with our 'No-Code' method.",
                "How to find 'Hot Niches' that are begging to buy.",
                "The secret to making sales while you sleep (literally)."
              ].map((item, index) => (
                <div key={index} className="flex items-start gap-3">
                    <div className="bg-brand-green rounded-full p-1 mt-0.5 shadow-lg flex-shrink-0 border border-white/20">
                        <Check className="text-white w-4 h-4 md:w-5 md:h-5" strokeWidth={3} />
                    </div>
                    <span className="text-white font-sans text-lg md:text-xl font-semibold shadow-black/5 leading-snug">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Decision Moment CTA Area */}
          <div className="flex flex-col items-center w-full max-w-2xl animate-in slide-in-from-bottom-8 duration-700 delay-200">
              
              {/* Price Anchoring */}
              <div className="flex flex-col md:flex-row items-center gap-2 md:gap-6 mb-6 font-heading bg-black/20 px-6 py-2 rounded-xl backdrop-blur-sm border border-white/10">
                 <span className="text-white/60 text-xl font-bold decoration-red-500/80 line-through decoration-2">Regular Price: $297</span>
                 <span className="hidden md:block w-px h-6 bg-white/20"></span>
                 <span className="text-brand-yellow text-3xl md:text-4xl font-black drop-shadow-md flex items-center gap-2">
                    Today: $13 
                    <span className="text-sm bg-brand-red text-white px-2 py-0.5 rounded text-center uppercase tracking-wider font-bold animate-pulse">80% OFF</span>
                 </span>
              </div>

              <div className="w-full relative transform hover:scale-[1.02] transition-transform duration-300 group">
                  <div className="absolute -inset-1 bg-gradient-to-r from-brand-yellow via-white to-brand-yellow rounded-xl blur opacity-30 group-hover:opacity-60 transition-opacity duration-300 animate-pulse"></div>
                  <CTAButton 
                    href="https://llewellyn12.gumroad.com/l/yztbna" 
                    text="👉 Get Instant Access to the Masterclass"
                    footerText="Start today • Beginner-friendly • Learn at your own pace"
                    className="relative z-10 w-full !py-0"
                  />
              </div>
          </div>

        </div>
      </SectionWrapper>
    </div>
  );
};

export default Hero;