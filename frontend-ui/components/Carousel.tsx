'use client';

import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import Image from 'next/image';

const slides = [
  {
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=2072&auto=format&fit=crop',
    title: 'THE TECH REVOLUTION',
    subtitle: 'Discover the next generation of performance gadgets.',
    cta: 'Shop Now',
    color: 'from-blue-600/20',
  },
  {
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=2070&auto=format&fit=crop',
    title: 'LUXURY ESSENTIALS',
    subtitle: 'Curated fashion that defines your unique style.',
    cta: 'Explore All',
    color: 'from-purple-600/20',
  },
  {
    image: 'https://images.unsplash.com/photo-1616489953149-8f4e690069f5?q=80&w=2070&auto=format&fit=crop',
    title: 'MODERN SANCTUARY',
    subtitle: 'Elevate your living space with minimalist design.',
    cta: 'View Collection',
    color: 'from-orange-600/20',
  },
];

export default function Carousel() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrent(current === slides.length - 1 ? 0 : current + 1);
  };

  const prevSlide = () => {
    setCurrent(current === 0 ? slides.length - 1 : current - 1);
  };

  return (
    <div className="group relative h-[500px] w-full overflow-hidden sm:h-[700px]">
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-all duration-1000 ease-in-out ${
            index === current ? 'scale-100 opacity-100' : 'scale-110 opacity-0'
          }`}
        >
          <Image
            src={slide.image}
            alt={slide.title}
            fill
            className="object-cover brightness-50 contrast-125"
            priority={index === 0}
          />
          
          {/* Gradient Overlay */}
          <div className={`absolute inset-0 bg-gradient-to-r ${slide.color} to-transparent`} />

          <div className="absolute inset-0 flex flex-col items-start justify-center px-6 sm:px-12 lg:px-24">
            <div className="max-w-3xl space-y-6">
              <span className="inline-block rounded-full bg-white/10 px-4 py-1.5 text-[10px] font-black uppercase tracking-[0.3em] text-white backdrop-blur-md">
                 New Season 2026
              </span>
              <h1 className="text-5xl font-black leading-[0.9] tracking-tighter text-white sm:text-8xl lg:text-9xl">
                {slide.title}
              </h1>
              <p className="max-w-xl text-lg font-bold leading-relaxed text-gray-200 sm:text-2xl">
                {slide.subtitle}
              </p>
              <div className="flex flex-wrap gap-4 pt-8">
                <button className="flex items-center gap-3 rounded-2xl bg-white px-8 py-4 text-sm font-black uppercase tracking-widest text-black shadow-2xl transition-all hover:bg-primary hover:text-primary-foreground hover:scale-105 active:scale-95">
                  {slide.cta}
                  <ArrowRight className="h-5 w-5" />
                </button>
                <button className="rounded-2xl border-2 border-white/30 bg-white/10 px-8 py-4 text-sm font-black uppercase tracking-widest text-white backdrop-blur-md transition-all hover:bg-white/20">
                  Wishlist
                </button>
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Navigation Arrows */}
      <div className="absolute bottom-12 right-12 hidden gap-4 md:flex">
        <button
          onClick={prevSlide}
          className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-white backdrop-blur-md transition-all hover:bg-white hover:text-black"
        >
          <ChevronLeft className="h-6 w-6" />
        </button>
        <button
          onClick={nextSlide}
          className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-white backdrop-blur-md transition-all hover:bg-white hover:text-black"
        >
          <ChevronRight className="h-6 w-6" />
        </button>
      </div>

      {/* Progress Indicators */}
      <div className="absolute bottom-12 left-12 flex items-center gap-4">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className="group relative h-10 w-10 transition-all"
          >
             <div className={`absolute left-0 top-1/2 h-[2px] w-full bg-white/20 transition-all ${index === current ? 'bg-white' : ''}`} />
             <span className={`absolute -top-4 left-0 text-[10px] font-black text-white/50 transition-all ${index === current ? 'text-white' : ''}`}>
               0{index + 1}
             </span>
          </button>
        ))}
      </div>
    </div>
  );
}

