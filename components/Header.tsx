import React from 'react';
import SectionWrapper from './SectionWrapper';

const Header: React.FC = () => {
  return (
    <div className="bg-brand-orange py-4 md:py-8 border-b border-black/10">
      <SectionWrapper maxWidth="max-w-4xl">
        <div className="bg-brand-yellow p-4 md:p-6 shadow-md rounded-sm text-center">
            <p className="text-black font-sans text-lg md:text-xl font-medium leading-tight">
                <strong>ATTENTION:</strong> Anyone who is sick and tired of not making money online...
            </p>
        </div>
      </SectionWrapper>
    </div>
  );
};

export default Header;