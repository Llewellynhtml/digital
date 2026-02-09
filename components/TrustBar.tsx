import React from 'react';
import SectionWrapper from './SectionWrapper';
import { Box, Hexagon, Triangle, Circle, Square } from 'lucide-react';

const TrustBar: React.FC = () => {
  return (
    <div className="bg-white py-8 border-b border-gray-100">
      <SectionWrapper>
        <p className="text-center text-gray-400 text-xs font-bold uppercase tracking-widest mb-6">
          Strategies featured in major publications
        </p>
        <div className="flex flex-wrap justify-center gap-8 md:gap-16 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
          <div className="flex items-center gap-2 group">
            <Hexagon className="w-8 h-8 text-blue-600 fill-current opacity-20 group-hover:opacity-100" />
            <span className="font-heading font-black text-xl text-gray-600 group-hover:text-blue-900">TechDaily</span>
          </div>
          <div className="flex items-center gap-2 group">
            <Triangle className="w-8 h-8 text-green-600 fill-current opacity-20 group-hover:opacity-100 rotate-180" />
            <span className="font-heading font-black text-xl text-gray-600 group-hover:text-green-900">GrowthHacker</span>
          </div>
          <div className="flex items-center gap-2 group">
            <Circle className="w-8 h-8 text-purple-600 fill-current opacity-20 group-hover:opacity-100" />
            <span className="font-heading font-black text-xl text-gray-600 group-hover:text-purple-900">IndieMaker</span>
          </div>
          <div className="flex items-center gap-2 group">
            <Square className="w-8 h-8 text-red-600 fill-current opacity-20 group-hover:opacity-100" />
            <span className="font-heading font-black text-xl text-gray-600 group-hover:text-red-900">BusinessInsider</span>
          </div>
          <div className="flex items-center gap-2 group">
            <Box className="w-8 h-8 text-orange-600 fill-current opacity-20 group-hover:opacity-100" />
            <span className="font-heading font-black text-xl text-gray-600 group-hover:text-orange-900">ProductHunt</span>
          </div>
        </div>
      </SectionWrapper>
    </div>
  );
};

export default TrustBar;