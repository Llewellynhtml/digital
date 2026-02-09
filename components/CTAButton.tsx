import React from 'react';
import { ArrowRight, Lock } from 'lucide-react';

interface CTAButtonProps {
  text?: string;
  subtext?: string;
  footerText?: string;
  onClick?: () => void;
  className?: string;
  href?: string;
  showPaymentIcons?: boolean;
}

const CTAButton: React.FC<CTAButtonProps> = ({ 
  text = "Get Instant Access", 
  subtext,
  footerText,
  onClick,
  className = "",
  href,
  showPaymentIcons = true
}) => {
  const buttonClasses = `
    group relative 
    bg-gradient-to-b from-green-500 to-green-700 hover:from-green-400 hover:to-green-600
    text-white 
    font-heading font-black 
    py-4 px-6 md:py-5 md:px-10 
    rounded-xl 
    shadow-[0_4px_0_rgb(21,128,61)] hover:shadow-[0_2px_0_rgb(21,128,61)] hover:translate-y-[2px]
    active:shadow-none active:translate-y-[4px]
    transition-all duration-150
    flex items-center gap-3 md:gap-5
    w-full md:w-auto 
    justify-center
    overflow-hidden
    cursor-pointer
    border-t border-white/20
  `;

  const content = (
    <>
        {/* Shine element */}
        <div className="absolute inset-0 -translate-x-[100%] group-hover:translate-x-[100%] transition-transform duration-1000 ease-in-out bg-gradient-to-r from-transparent via-white/30 to-transparent skew-x-12 z-0"></div>
        
        <div className="relative z-10 bg-white/10 p-2 rounded-full border border-white/10 group-hover:bg-white/20 transition-colors">
            <ArrowRight className="w-6 h-6 md:w-8 md:h-8" />
        </div>
        
        <div className="flex flex-col items-start relative z-10">
            <span className="text-lg md:text-2xl leading-none tracking-tight drop-shadow-sm uppercase text-left">{text}</span>
            {subtext && (
                <span className="text-[10px] md:text-xs font-sans font-bold text-green-100 mt-1 tracking-wider uppercase flex items-center gap-1">
                   <Lock className="w-3 h-3" /> {subtext}
                </span>
            )}
        </div>
    </>
  );

  return (
    <div className={`flex flex-col items-center justify-center ${className}`}>
      {href ? (
        <a href={href} className={buttonClasses} onClick={onClick}>
          {content}
        </a>
      ) : (
        <button onClick={onClick} className={buttonClasses}>
          {content}
        </button>
      )}

      {footerText && (
          <div className="mt-3 flex items-center justify-center gap-1.5 text-xs md:text-sm font-medium text-gray-500 opacity-90 text-center leading-tight">
             {/* Show Lock icon if text relates to security */}
             {(footerText.toLowerCase().includes('secure') || footerText.toLowerCase().includes('checkout')) && (
                 <Lock className="w-3 h-3 md:w-4 md:h-4 text-gray-400 flex-shrink-0" />
             )}
             <span>{footerText}</span>
          </div>
      )}
    </div>
  );
};

export default CTAButton;