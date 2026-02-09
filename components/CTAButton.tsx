import React from 'react';
import { ShoppingCart, CreditCard } from 'lucide-react';

interface CTAButtonProps {
  text?: string;
  onClick?: () => void;
  className?: string;
  href?: string;
}

const CTAButton: React.FC<CTAButtonProps> = ({ 
  text = "CLICK HERE TO GET INSTANT ACCESS", 
  onClick,
  className = "",
  href
}) => {
  const buttonClasses = `
    group relative 
    bg-green-600 hover:bg-green-700
    text-white 
    font-heading font-black 
    text-lg md:text-3xl 
    py-5 px-4 md:py-6 md:px-16 
    rounded-xl 
    shadow-[0_4px_14px_0_rgba(22,163,74,0.39)]
    hover:shadow-[0_6px_24px_rgba(21,128,61,0.6)]
    hover:-translate-y-1 
    hover:scale-105
    transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)]
    flex items-center gap-2 md:gap-4 
    w-full md:w-auto 
    text-center justify-center
    overflow-hidden
    cursor-pointer
  `;

  const content = (
    <>
        {/* Shine element */}
        <div className="absolute inset-0 -translate-x-[120%] group-hover:translate-x-[120%] transition-transform duration-700 ease-in-out bg-gradient-to-r from-transparent via-white/50 to-transparent skew-x-12 z-0"></div>
        
        {/* Icon with rotation animation */}
        <ShoppingCart className="w-5 h-5 md:w-10 md:h-10 transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110 relative z-10 flex-shrink-0" />
        
        <span className="tracking-wider relative z-10 drop-shadow-md leading-tight">{text}</span>
    </>
  );

  return (
    <div className={`flex flex-col items-center justify-center py-6 ${className}`}>
      {href ? (
        <a href={href} className={buttonClasses} onClick={onClick}>
          {content}
        </a>
      ) : (
        <button 
          onClick={onClick}
          className={buttonClasses}
        >
          {content}
        </button>
      )}
      
      <div className="mt-4 flex gap-2 justify-center opacity-80 grayscale hover:grayscale-0 transition-all scale-90 md:scale-100">
        <div className="flex gap-2 text-gray-500 text-sm font-bold items-center flex-wrap justify-center">
            <CreditCard className="w-6 h-6" />
            <span>VISA</span>
            <span className="mx-1">|</span>
            <span>MasterCard</span>
            <span className="mx-1">|</span>
            <span>PayPal</span>
            <span className="mx-1">|</span>
            <span>Amex</span>
        </div>
      </div>
    </div>
  );
};

export default CTAButton;