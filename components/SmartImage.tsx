import React, { useState } from 'react';
import { Image, Loader2, Package } from 'lucide-react';

interface SmartImageProps {
  srcs: string[]; // Array of URLs to try in sequence: [preferred, backup, fallback]
  alt: string;
  className?: string;
  containerClassName?: string;
  priority?: boolean;
}

const SmartImage: React.FC<SmartImageProps> = ({
  srcs,
  alt,
  className = "",
  containerClassName = "",
  priority = false,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  const currentSrc = srcs[currentIndex];

  const handleError = () => {
    // If we have more sources to try, move to the next one
    if (currentIndex < srcs.length - 1) {
      setCurrentIndex(prev => prev + 1);
      // Keep loading true
    } else {
      // No more sources, show error state
      setHasError(true);
      setIsLoading(false);
    }
  };

  const handleLoad = () => {
    setIsLoading(false);
  };

  return (
    <div className={`relative overflow-hidden bg-gray-100/50 ${containerClassName}`}>
      
      {/* Premium Loading Skeleton */}
      {isLoading && (
        <div className="absolute inset-0 z-10 flex items-center justify-center bg-gray-100">
           {/* Shimmer Overlay */}
           <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/60 to-transparent -skew-x-12 animate-[shimmer_1.5s_infinite] w-full h-full"></div>
           
           {/* Branding Placeholder - Adds to the 'Excellence' factor */}
           <div className="relative z-20 opacity-10 animate-pulse">
               <Package className="w-12 h-12 text-brand-dark" />
           </div>
        </div>
      )}

      {/* Error Fallback UI */}
      {hasError && !isLoading && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-gray-50 text-gray-400 p-4 text-center border-2 border-dashed border-gray-200">
           <Image className="w-8 h-8 mb-2 opacity-50" />
           <span className="text-[10px] font-bold uppercase tracking-widest">Image Missing</span>
        </div>
      )}

      {/* The Image with "Blur-Up" Transition */}
      <img
        src={currentSrc}
        alt={alt}
        className={`
            w-full h-full ${className} 
            transition-all duration-700 ease-out 
            ${isLoading ? 'opacity-0 scale-105 blur-md' : 'opacity-100 scale-100 blur-0'}
        `}
        onLoad={handleLoad}
        onError={handleError}
        loading={priority ? "eager" : "lazy"}
      />
    </div>
  );
};

export default SmartImage;