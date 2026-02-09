import React, { useState, useEffect } from 'react';
import CTAButton from './CTAButton';
import CountdownTimer from './CountdownTimer';
import SectionWrapper from './SectionWrapper';

const StickyFooter: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show after scrolling down 600px
      if (window.scrollY > 600) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-0 left-0 w-full bg-white border-t-4 border-brand-orange shadow-[0_-4px_20px_rgba(0,0,0,0.15)] z-50 animate-in slide-in-from-bottom duration-500">
      <SectionWrapper maxWidth="max-w-6xl">
        <div className="flex flex-col md:flex-row items-center justify-between py-2 md:py-3 gap-2 md:gap-4">
          <div className="hidden md:flex flex-col">
            <span className="font-heading font-black text-brand-dark text-xl uppercase tracking-wide">Limited Time Offer - Only $13!</span>
            <div className="flex items-center gap-2 text-sm text-gray-600 font-bold">
               <span>Price increases in:</span>
               <CountdownTimer />
            </div>
          </div>
          
          <div className="flex items-center gap-4 w-full md:w-auto justify-between md:justify-end">
             <div className="md:hidden bg-brand-bg px-3 py-1 rounded">
                <CountdownTimer />
             </div>
             {/* Override CTAButton padding for compact fit */}
             <div className="scale-90 origin-right">
                <CTAButton 
                    text="Get Instant Access" 
                    footerText="Secure checkout • Immediate access"
                    className="!py-0" 
                    href="https://llewellyn12.gumroad.com/l/yztbna"
                />
             </div>
          </div>
        </div>
      </SectionWrapper>
    </div>
  );
};

export default StickyFooter;