import React from 'react';
import SectionWrapper from './SectionWrapper';
import { CheckCircle2 } from 'lucide-react';

const Recap: React.FC = () => {
  return (
    <div className="bg-white py-12">
      <SectionWrapper>
        <h2 className="text-center font-heading text-4xl mb-8">
            Are You Ready To Start Your 6 Figure Digital Product Business?
        </h2>
        
        <ul className="space-y-4 max-w-4xl mx-auto">
            {[
                "You will learn exactly what you need to do step by step to create and sell digital products online.",
                "Discover the RIGHT STRATEGY on how to do this correctly, rather than wasting precious time on methods that don't work.",
                "Get started today and start your path to true freedom.",
                "Anyone can create and sell profitable digital products, even if you have no experience or expertise.",
                "Finally, start that online business you have dreamt of, be able to quit your job, and be financially secure.",
                "Never have to worry about money again!"
            ].map((item, i) => (
                <li key={i} className="flex gap-4 text-lg md:text-xl font-sans text-gray-800">
                    <CheckCircle2 className="text-brand-green w-8 h-8 flex-shrink-0" />
                    <span>{item}</span>
                </li>
            ))}
        </ul>
      </SectionWrapper>
    </div>
  );
};

export default Recap;