import React from 'react';
import SectionWrapper from './SectionWrapper';
import { CheckCircle2, MapPin } from 'lucide-react';
import SmartImage from './SmartImage';

const Story: React.FC = () => {
  return (
    <div className="bg-white py-12 md:py-20 relative">
      <SectionWrapper maxWidth="max-w-3xl">
        <div className="font-sans text-gray-700 text-lg md:text-xl leading-8 md:leading-9 space-y-6">
          
          {/* Author Profile Header */}
          <div className="flex flex-col sm:flex-row items-center gap-6 bg-gradient-to-br from-gray-50 to-white p-8 rounded-2xl border border-gray-100 shadow-lg mb-12 transform hover:scale-[1.01] transition-transform">
             <div className="w-24 h-24 sm:w-32 sm:h-32 flex-shrink-0 relative">
                <div className="absolute inset-0 bg-brand-orange rounded-full blur opacity-20 translate-y-2"></div>
                <div className="w-full h-full rounded-full border-4 border-white shadow-md overflow-hidden bg-gray-200 relative z-10">
                    {/* Updated to use the provided Google Drive image */}
                    <SmartImage 
                        srcs={[
                          "https://drive.google.com/thumbnail?id=16bSsByu4_9Svwo04dckTp5KIQeVial2e&sz=w800",
                          "/images/lesego.jpg", 
                          "https://placehold.co/200x200/3d4447/ffffff?text=LL"
                        ]} 
                        alt="Lesego Llewellyn" 
                        containerClassName="w-full h-full"
                        className="object-cover"
                    />
                </div>
             </div>
             <div className="text-center sm:text-left">
                <p className="text-xs font-bold text-brand-orange uppercase tracking-widest mb-1">From the desk of</p>
                <h3 className="font-heading font-black text-3xl text-gray-900 mb-2">Lesego Llewellyn</h3>
                <div className="flex flex-wrap justify-center sm:justify-start gap-4 text-sm text-gray-500 font-medium">
                    <span className="flex items-center gap-1"><MapPin className="w-4 h-4" /> Digital Entrepreneur</span>
                    <span className="hidden sm:inline text-gray-300">|</span>
                    <span>Product Strategy Expert</span>
                </div>
             </div>
          </div>
          
          <h2 className="font-heading text-3xl md:text-4xl font-black text-brand-dark leading-tight mb-8">
            "I’ve spent thousands on courses, failed at 5 different side hustles, and almost gave up..."
          </h2>
          
          <p>
            Does this sound familiar?
          </p>

          <p>
             You see people on social media flashing their dashboard screenshots, claiming it's "easy". So you try their method. You buy the inventory, you run the ads, you build the store.
          </p>
          
          <p>
            And then? <span className="bg-red-50 text-red-800 px-2 py-0.5 font-bold border-b border-red-200">Crickets.</span>
          </p>
          
          <p>
            I know that feeling of frustration deep in my bones. I used to stare at my ceiling at 2 AM, wondering if I was just not "smart enough" to make money online.
          </p>

          <div className="border-l-4 border-brand-orange pl-6 py-4 my-8 bg-orange-50/50 rounded-r-lg italic text-gray-800 font-medium">
            "The turning point came when I stopped trying to sell *other people's* products and started creating my own."
          </div>
          
          <p>
            I realized that the real wealth wasn't in dropshipping cheap gadgets or trading volatile crypto markets. 
          </p>
          
          <p>
            The secret was in <strong className="text-brand-dark bg-yellow-200 px-1">Digital Products.</strong>
          </p>
          
          <p>
            Once I launched my first simple PDF guide, my phone started buzzing with sales notifications while I was at the grocery store. Then while I was at the gym. Then while I was sleeping.
          </p>

          <p>
            It wasn't magic. It was a <strong>system.</strong>
          </p>

          {/* Credibility / Why Me Section */}
          <div className="bg-brand-dark text-white p-8 rounded-xl my-10 relative overflow-hidden shadow-2xl">
             <div className="relative z-10">
                 <h3 className="font-heading text-2xl font-bold mb-4 text-brand-yellow">Why Listen To Me?</h3>
                 <p className="text-gray-300 mb-6 leading-relaxed">
                    I didn't just read a book on this. I lived it. I've spent the last few years refining a process that removes all the guesswork.
                 </p>
                 <ul className="space-y-3">
                    <li className="flex items-start gap-3">
                        <CheckCircle2 className="w-6 h-6 text-brand-green flex-shrink-0 mt-0.5" />
                        <span>I’ve helped thousands of students launch their first product.</span>
                    </li>
                    <li className="flex items-start gap-3">
                        <CheckCircle2 className="w-6 h-6 text-brand-green flex-shrink-0 mt-0.5" />
                        <span>My system works even if you have zero tech skills.</span>
                    </li>
                    <li className="flex items-start gap-3">
                        <CheckCircle2 className="w-6 h-6 text-brand-green flex-shrink-0 mt-0.5" />
                        <span>I focus on <strong>profit</strong>, not just revenue. (Keep what you make).</span>
                    </li>
                 </ul>
             </div>
             {/* Background decoration */}
             <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-2xl"></div>
          </div>

          <p>
            I built the <strong>Digital Product Masterclass</strong> to be the resource I wish I had when I started. No fluff. No theory. Just a straight line to results.
          </p>

          <p>
            I’m putting my name on the line because I know this works. If you’re willing to put in the work, I’ll show you the way.
          </p>

        </div>
      </SectionWrapper>
    </div>
  );
};

export default Story;