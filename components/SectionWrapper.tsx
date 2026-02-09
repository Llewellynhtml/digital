import React, { ReactNode } from 'react';

interface SectionWrapperProps {
  children: ReactNode;
  className?: string;
  maxWidth?: string;
}

const SectionWrapper: React.FC<SectionWrapperProps> = ({ children, className = '', maxWidth = 'max-w-6xl' }) => {
  return (
    <div className={`mx-auto px-4 ${maxWidth} ${className}`}>
      {children}
    </div>
  );
};

export default SectionWrapper;