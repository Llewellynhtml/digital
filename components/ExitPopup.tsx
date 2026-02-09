import React, { useState, useEffect } from 'react';
import { X, AlertTriangle } from 'lucide-react';
import CTAButton from './CTAButton';

const ExitPopup: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [hasTriggered, setHasTriggered] = useState(false);

  useEffect(() => {
    const handleMouseLeave = (e: MouseEvent) => {
      // Trigger if mouse leaves the top of the browser window
      if (e.clientY <= 0 && !hasTriggered) {
        // Check session storage to ensure we don't annoy the user
        const alreadySeen = sessionStorage.getItem('exit_popup_seen');
        if (!alreadySeen) {
          setIsOpen(true);
          setHasTriggered(true);
          sessionStorage.setItem('exit_popup_seen', 'true');
        }
      }
    };

    document.addEventListener('mouseleave', handleMouseLeave);
    return () => document.removeEventListener('mouseleave', handleMouseLeave);
  }, [hasTriggered]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
        onClick={() => setIsOpen(false)}
      ></div>

      {/* Modal */}
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden animate-in fade-in zoom-in duration-300">
        <button 
          onClick={() => setIsOpen(false)}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors bg-gray-100 rounded-full p-1"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="bg-brand-red p-6 text-white text-center">
            <div className="flex justify-center mb-4">
                <div className="bg-white/20 p-3 rounded-full animate-bounce">
                    <AlertTriangle className="w-8 h-8 text-white" />
                </div>
            </div>
            <h2 className="font-heading text-3xl font-black uppercase tracking-wide">Wait! Don't Go!</h2>
            <p className="font-sans text-white/90 text-lg mt-2">
                We want to help you start your business today.
            </p>
        </div>

        <div className="p-8 text-center space-y-6">
            <div>
                <p className="text-gray-600 text-lg mb-2">
                    If you leave now, you'll miss out on the <span className="font-bold text-brand-red">$191 worth of FREE bonuses</span> and the complete system valued at <span className="font-black text-gray-900">$297</span>.
                </p>
                <p className="font-bold text-2xl text-gray-800">
                    Get Access Now For Just <span className="text-brand-green text-3xl">$13</span>
                </p>
            </div>

            <div className="space-y-3">
                <CTAButton 
                    text="Get Instant Access" 
                    footerText="Secure checkout • Immediate access after payment"
                    className="!py-0"
                    onClick={() => setIsOpen(false)}
                    href="https://llewellyn12.gumroad.com/l/yztbna"
                />
                <button 
                    onClick={() => setIsOpen(false)}
                    className="text-gray-400 text-sm hover:text-gray-600 underline decoration-dotted mt-2"
                >
                    No thanks, I don't want to make money online
                </button>
            </div>
        </div>
      </div>
    </div>
  );
};

export default ExitPopup;