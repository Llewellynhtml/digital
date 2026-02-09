import React from 'react';
import SectionWrapper from './SectionWrapper';
import { Shield, Lock, Zap, Users } from 'lucide-react';

const SocialProof: React.FC = () => {
  return (
    <div className="bg-gray-50 py-12 border-t border-b border-gray-200">
      <SectionWrapper>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="flex flex-col items-center text-center space-y-3">
                <div className="bg-white p-4 rounded-full shadow-sm border border-gray-100 text-brand-green">
                    <Lock size={32} strokeWidth={1.5} />
                </div>
                <div>
                    <h3 className="font-bold text-gray-800">Secure Payment</h3>
                    <p className="text-sm text-gray-500">256-bit SSL Encrypted</p>
                </div>
            </div>
            
            <div className="flex flex-col items-center text-center space-y-3">
                <div className="bg-white p-4 rounded-full shadow-sm border border-gray-100 text-brand-orange">
                    <Shield size={32} strokeWidth={1.5} />
                </div>
                <div>
                    <h3 className="font-bold text-gray-800">Money Back Guarantee</h3>
                    <p className="text-sm text-gray-500">30 Days Risk-Free</p>
                </div>
            </div>

             <div className="flex flex-col items-center text-center space-y-3">
                <div className="bg-white p-4 rounded-full shadow-sm border border-gray-100 text-brand-yellow">
                    <Zap size={32} strokeWidth={1.5} />
                </div>
                <div>
                    <h3 className="font-bold text-gray-800">Instant Access</h3>
                    <p className="text-sm text-gray-500">Immediate Digital Delivery</p>
                </div>
            </div>

             <div className="flex flex-col items-center text-center space-y-3">
                <div className="bg-white p-4 rounded-full shadow-sm border border-gray-100 text-blue-500">
                    <Users size={32} strokeWidth={1.5} />
                </div>
                <div>
                    <h3 className="font-bold text-gray-800">5,000+ Students</h3>
                    <p className="text-sm text-gray-500">Join Our Community</p>
                </div>
            </div>
        </div>
      </SectionWrapper>
    </div>
  );
};

export default SocialProof;