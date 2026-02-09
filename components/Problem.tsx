import React from 'react';
import SectionWrapper from './SectionWrapper';

const Problem: React.FC = () => {
  return (
    <div className="bg-brand-bg py-12">
      <SectionWrapper>
        <h2 className="text-center font-heading text-4xl md:text-5xl mb-12 text-black">
          Does This Apply To YOU?
        </h2>
        
        <div className="max-w-4xl mx-auto space-y-6 font-sans text-lg md:text-xl text-gray-800">
          <p>
            You think you <strong>don't</strong> have the <strong>experience</strong> or <strong>knowledge</strong> to create a product to sell online.
          </p>
          <p>
            You are tired of spending <em>hours and hours</em> at your laptop trying to figure out the right <strong>strategy</strong>.
          </p>
          <p>
            You live <strong>paycheck</strong> to paycheck and really want to create a successful online business.
          </p>
          <p>
            You want to learn how to create <strong><u>simple</u></strong> digital products you can sell online for a <strong>profit.</strong>
          </p>
        </div>
      </SectionWrapper>
    </div>
  );
};

export default Problem;