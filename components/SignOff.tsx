import React from 'react';
import SectionWrapper from './SectionWrapper';

const SignOff: React.FC = () => {
  return (
    <div className="bg-white py-12">
      <SectionWrapper>
        <div className="max-w-4xl mx-auto font-sans text-lg text-gray-800 space-y-6">
            <div className="mb-8">
                <p className="mb-4">To Your Future Success,</p>
                <div className="font-heading font-black text-3xl text-brand-dark transform -rotate-2 inline-block border-b-2 border-brand-orange pb-2">
                    Lesego Llewellyn
                </div>
            </div>
            
            <p className="bg-gray-50 p-6 rounded-xl border-l-4 border-brand-orange shadow-sm">
                <strong>P.S.</strong> - <em>Getting access to this course today will help you finally figure out how YOU can create simple products to sell online for massive profits. The number one issue with most people is they think they do not have the expertise or experience to create a product to sell. Let alone make huge profits from. This ends today. Get the guide, take action, and we will show you exactly how YOU CAN do this.</em>
            </p>

            <p className="bg-gray-50 p-6 rounded-xl border-l-4 border-brand-dark shadow-sm">
                <strong>P.P.S.</strong> – <em>You have nothing to lose by getting this course today! With a money-back guarantee, you have everything to gain and zero to lose. Your situation will not change unless you start doing something different, today could be that day.</em>
            </p>
        </div>
      </SectionWrapper>
    </div>
  );
};

export default SignOff;