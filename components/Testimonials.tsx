import React, { useState, useEffect, useRef } from 'react';
import SectionWrapper from './SectionWrapper';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import SmartImage from './SmartImage';

const Testimonials: React.FC = () => {
  const [current, setCurrent] = useState(0);
  const [touchStart, setTouchStart] = useState(0);
  const [touchEnd, setTouchEnd] = useState(0);
  const autoPlayRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const testimonials = [
    {
      name: "Sarah Jenkins",
      role: "Digital Creator",
      image: "https://i.pravatar.cc/150?u=sarah",
      content: `I've bought so many courses that promised the world and delivered nothing. This Masterclass is different. I created my first ebook in a weekend and made $200 the first day I launched it!`,
      stars: 5
    },
    {
      name: "Mike Thompson",
      role: "Entrepreneur",
      image: "https://i.pravatar.cc/150?u=mike",
      content: "The section on 'Problem Solving' products completely shifted my mindset. I was trying to sell things people didn't need. Once I switched strategies using this guide, my sales exploded.",
      stars: 5
    },
    {
      name: "Jessica Lee",
      role: "Stay-at-home Mom",
      image: "https://i.pravatar.cc/150?u=jessica",
      content: `I didn't think I had any 'skills' to sell. This course showed me how to package knowledge I already had. Now I make an extra $1000/month passively. It's a game changer.`,
      stars: 5
    },
    {
      name: "David Chen",
      role: "Software Developer",
      image: "https://i.pravatar.cc/150?u=david",
      content: "As a dev, I thought I knew tech, but I didn't know sales. This course bridged the gap. I packaged my code snippets into a premium library and it's paying my rent now.",
      stars: 5
    },
    {
      name: "Amanda Richards",
      role: "Fitness Coach",
      image: "https://i.pravatar.cc/150?u=amanda",
      content: "I transformed my workout plans into a digital guide following the step-by-step instructions. It was surprisingly easy and now I have clients buying it while I sleep!",
      stars: 5
    }
  ];

  const prev = () => setCurrent(c => (c === 0 ? testimonials.length - 1 : c - 1));
  const next = () => setCurrent(c => (c === testimonials.length - 1 ? 0 : c + 1));

  // Auto-play functionality
  useEffect(() => {
    startAutoPlay();
    return () => stopAutoPlay();
  }, [current]);

  const startAutoPlay = () => {
    stopAutoPlay();
    autoPlayRef.current = setTimeout(() => {
      next();
    }, 6000);
  };

  const stopAutoPlay = () => {
    if (autoPlayRef.current) {
      clearTimeout(autoPlayRef.current);
    }
  };

  // Touch handlers for swipe support
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.targetTouches[0].clientX);
    stopAutoPlay();
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > 50;
    const isRightSwipe = distance < -50;

    if (isLeftSwipe) {
      next();
    }
    if (isRightSwipe) {
      prev();
    }
    
    // Reset
    setTouchEnd(0);
    setTouchStart(0);
    startAutoPlay();
  };

  return (
    <div className="bg-brand-bg py-16 border-t border-b border-gray-200" id="testimonials">
      <SectionWrapper>
        <div className="text-center mb-12">
          <h2 className="font-heading text-3xl md:text-5xl text-brand-dark mb-4">
            See What Our Students Are Saying
          </h2>
          <p className="font-sans text-xl text-gray-600">
            Real results from real people just like you.
          </p>
        </div>
        
        <div 
            className="relative max-w-4xl mx-auto px-4 md:px-12"
            onMouseEnter={stopAutoPlay}
            onMouseLeave={startAutoPlay}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
        >
            {/* Slider Container */}
            <div className="overflow-hidden rounded-2xl">
                <div 
                    className="flex transition-transform duration-500 ease-in-out cursor-grab active:cursor-grabbing" 
                    style={{ transform: `translateX(-${current * 100}%)` }}
                >
                    {testimonials.map((t, i) => (
                        <div key={i} className="min-w-full px-2 md:px-4 pb-8 pt-4">
                            <div className="bg-white p-8 md:p-10 rounded-2xl shadow-lg border border-gray-100 flex flex-col items-center text-center h-full relative select-none">
                                <Quote className="absolute top-6 left-6 text-brand-orange/10 w-16 h-16 transform -scale-x-100" />
                                
                                {/* Avatar Container */}
                                <div className="w-24 h-24 mb-6 relative z-10">
                                    <div className="w-full h-full rounded-full border-4 border-brand-orange overflow-hidden shadow-md">
                                        <SmartImage 
                                            srcs={[t.image, `https://placehold.co/150x150/orange/white?text=${t.name.charAt(0)}`]}
                                            alt={t.name}
                                            containerClassName="w-full h-full"
                                            className="object-cover"
                                        />
                                    </div>
                                </div>

                                <p className="font-sans text-gray-700 text-lg md:text-xl italic mb-6 leading-relaxed relative z-10">"{t.content}"</p>
                                <div className="flex gap-1 text-brand-yellow mb-4 justify-center">
                                    {[...Array(t.stars)].map((_, i) => <Star key={i} fill="currentColor" size={20} />)}
                                </div>
                                <div>
                                    <h4 className="font-bold text-xl text-brand-dark">{t.name}</h4>
                                    <p className="text-sm text-gray-500 uppercase tracking-wide font-bold">{t.role}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Navigation Buttons (Hidden on mobile to encourage swiping) */}
            <button 
                onClick={(e) => { e.stopPropagation(); prev(); }}
                className="absolute left-0 top-1/2 -translate-y-1/2 -ml-2 md:-ml-6 bg-white hover:bg-brand-orange hover:text-white text-brand-dark p-3 rounded-full shadow-lg transition-all border border-gray-200 z-20 group hidden md:block"
                aria-label="Previous testimonial"
            >
                <ChevronLeft className="w-6 h-6 group-hover:scale-110 transition-transform" />
            </button>
            <button 
                onClick={(e) => { e.stopPropagation(); next(); }}
                className="absolute right-0 top-1/2 -translate-y-1/2 -mr-2 md:-mr-6 bg-white hover:bg-brand-orange hover:text-white text-brand-dark p-3 rounded-full shadow-lg transition-all border border-gray-200 z-20 group hidden md:block"
                aria-label="Next testimonial"
            >
                <ChevronRight className="w-6 h-6 group-hover:scale-110 transition-transform" />
            </button>

            {/* Dots */}
            <div className="flex justify-center gap-3 mt-4">
                {testimonials.map((_, i) => (
                    <button 
                        key={i}
                        onClick={(e) => { e.stopPropagation(); setCurrent(i); }}
                        className={`transition-all duration-300 rounded-full ${i === current ? 'bg-brand-orange w-8 h-3' : 'bg-gray-300 w-3 h-3 hover:bg-gray-400'}`}
                        aria-label={`Go to testimonial ${i + 1}`}
                    />
                ))}
            </div>
        </div>
      </SectionWrapper>
    </div>
  );
};

export default Testimonials;