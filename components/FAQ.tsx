import React, { useState } from 'react';
import SectionWrapper from './SectionWrapper';
import { ChevronDown, ChevronUp } from 'lucide-react';

interface FAQItemProps {
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
}

const FAQItem: React.FC<FAQItemProps> = ({ question, answer, isOpen, onToggle }) => {
  return (
    <div 
        className={`bg-white/10 rounded-lg mb-4 overflow-hidden border border-white/5 cursor-pointer transition-all duration-300 hover:bg-white/15 ${isOpen ? 'bg-white/15 ring-1 ring-white/10' : ''}`}
        onClick={onToggle}
    >
        <div className="p-6 flex justify-between items-center">
            <h3 className="text-brand-orange font-bold text-xl flex gap-3 items-center select-none">
                <span className="text-white text-2xl font-black">Q</span> {question}
            </h3>
            {isOpen ? <ChevronUp className="text-white/50" /> : <ChevronDown className="text-white/50" />}
        </div>
        
        <div className={`grid transition-[grid-template-rows] duration-300 ease-in-out ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
             <div className="overflow-hidden">
                <div className="px-6 pb-6">
                    <p className="text-gray-200 font-sans leading-relaxed border-t border-white/10 pt-4 pl-8">{answer}</p>
                </div>
             </div>
        </div>
    </div>
  );
};

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const handleToggle = (index: number) => {
    setOpenIndex(prev => (prev === index ? null : index));
  };

  const faqData = [
    {
        question: "What is this product about?",
        answer: "This is a complete guide on how to create and sell profitable digital products online step by step. You will learn the secrets of product creation and how you can build a 6 figure business with digital products."
    },
    {
        question: "How is this guide delivered?",
        answer: "You'll get instant access to a PDF version of this guide along with all the bonuses promised on this page. All waiting to be downloaded in the member's area instantly after purchase."
    },
    {
        question: "How can I get access?",
        answer: "Click on the 'CLICK HERE TO GET INSTANT ACCESS' buy button on this page, enter your details, and you'll be in!"
    },
    {
        question: "Is there a guarantee?",
        answer: "Yes, you get a 30-day money-back guarantee. Test out this product for a FULL 30 days with no risk whatsoever! If you don't like it, just email us for a refund."
    }
  ];

  return (
    <div className="bg-brand-dark py-16">
      <SectionWrapper>
        <h2 className="text-center text-white font-heading text-4xl mb-12">Frequently Asked Questions</h2>
        
        <div className="grid md:grid-cols-1 gap-4 max-w-4xl mx-auto">
            {faqData.map((item, index) => (
                <FAQItem 
                    key={index}
                    question={item.question}
                    answer={item.answer}
                    isOpen={openIndex === index}
                    onToggle={() => handleToggle(index)}
                />
            ))}
        </div>
      </SectionWrapper>
    </div>
  );
};

export default FAQ;