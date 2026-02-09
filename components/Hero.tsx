import React from 'react';
import SectionWrapper from './SectionWrapper';
import { Check } from 'lucide-react';
import CTAButton from './CTAButton';
import CountdownTimer from './CountdownTimer';

const Hero: React.FC = () => {
  // Simple plus pattern SVG data URI
  const bgPattern = `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`;

  return (
    <div className="bg-brand-orange pb-8 relative overflow-hidden" style={{ backgroundImage: bgPattern }}>
      {/* Dynamic Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-brand-orange/20 to-brand-orange pointer-events-none"></div>
      
      {/* Radial glow effect behind text */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-brand-yellow/20 blur-[100px] rounded-full pointer-events-none"></div>

      <SectionWrapper>
        <div className="text-center py-8 md:py-12 text-brand-bg relative z-10">
          <h1 className="font-heading font-thin text-4xl md:text-6xl lg:text-7xl leading-tight mb-6 drop-shadow-sm">
            "How To Build A <span className="font-black text-transparent bg-clip-text bg-gradient-to-br from-white to-brand-yellow drop-shadow-sm filter">6 Figure</span> Business Selling Digital Products Online?"
          </h1>
          <h2 className="font-heading font-light text-xl md:text-3xl mt-4 bg-black/10 inline-block px-8 py-3 rounded-full backdrop-blur-md border border-white/20 shadow-lg">
            Learn The Insider Secrets To Selling Profitable Digital Products!
          </h2>
        </div>

        <div className="mt-8 max-w-4xl mx-auto relative z-10">
          <ul className="space-y-6 md:pl-12">
            {[
              "Would you like to make a healthy 6 figure income selling simple digital products?",
              "What if YOU, without any experience or expertise could create a profitable digital product, ready to sell in a matter of days?",
              "Learn the exact method to create digital products online for huge profits, then rinse and repeat the method!",
              "Finally learn the skill which can create you the passive income lifestyle, where your online products sell 24/7, 365 days a year on autopilot!",
              "And much MUCH more..."
            ].map((item, index) => (
              <li key={index} className="flex items-start gap-4 transform hover:translate-x-2 transition-transform duration-300 group">
                <div className="bg-white/10 rounded-full p-1 group-hover:bg-white/20 transition-colors mt-1">
                    <Check className="text-brand-yellow w-6 h-6 md:w-8 md:h-8 flex-shrink-0 drop-shadow-sm" strokeWidth={3} />
                </div>
                <span className="text-brand-bg font-heading text-lg md:text-2xl leading-relaxed drop-shadow-sm">
                  <span dangerouslySetInnerHTML={{ __html: item.replace('6 figure', '<strong class="text-white border-b-2 border-brand-yellow/50">6 figure</strong>').replace('simple', '<strong class="text-white"><u>simple</u></strong>').replace('YOU', '<strong class="text-white"><u>YOU</u></strong>').replace('exact method', '<strong class="text-white">exact method</strong>').replace('skill', '<strong class="text-white">skill</strong>').replace('24/7', '<strong class="text-white">24/7</strong>').replace('autopilot!', '<strong class="text-white"><u>autopilot!</u></strong>').replace('MUCH', '<strong class="text-white">MUCH</strong>') }} />
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-12 relative z-10 flex flex-col items-center">
            <div className="relative">
                <CTAButton href="https://llewellyn12.gumroad.com/l/yztbna" />
                
                {/* Value Badge */}
                <div className="absolute -top-4 -right-4 md:-right-8 bg-brand-red text-white text-xs md:text-sm font-bold px-3 py-1 rounded-full shadow-lg transform rotate-12 animate-pulse border border-white/20">
                    Valued at $297
                </div>
            </div>
            
            <p className="mt-4 text-white/90 text-sm font-sans font-bold">
                <span className="text-brand-yellow">Get it today for only $13</span> • Secure Payment • 30 Day Guarantee
            </p>
        </div>
      </SectionWrapper>
    </div>
  );
};

export default Hero;