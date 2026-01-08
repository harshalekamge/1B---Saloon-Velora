
import React from 'react';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-32 bg-white relative scroll-mt-20">
      <div className="container mx-auto px-8">
        <div className="grid lg:grid-cols-2 gap-24 items-center">
          <div className="relative order-2 lg:order-1">
            <div className="relative z-10 grid grid-cols-2 gap-6">
              <div className="space-y-6 pt-12">
                <div className="rounded-2xl overflow-hidden aspect-[3/4] luxury-shadow grayscale hover:grayscale-0 transition-all duration-700">
                  <img src="https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&q=80&w=800" className="w-full h-full object-cover" alt="Luxury Spa Setting" />
                </div>
                <div className="rounded-2xl overflow-hidden aspect-square luxury-shadow">
                  <img src="https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&q=80&w=800" className="w-full h-full object-cover" alt="Skincare Formulations" />
                </div>
              </div>
              <div className="space-y-6">
                <div className="rounded-2xl overflow-hidden aspect-square luxury-shadow">
                  <img src="https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&q=80&w=800" className="w-full h-full object-cover" alt="Master Hair Styling" />
                </div>
                {/* Fixed Facial Wellness Image with better clarity and vibrant tones */}
                <div className="rounded-2xl overflow-hidden aspect-[3/4] luxury-shadow grayscale hover:grayscale-0 transition-all duration-700">
                  <img src="https://images.unsplash.com/photo-1512290902247-38416d639b74?auto=format&fit=crop&q=80&w=1000" className="w-full h-full object-cover" alt="Facial Therapy Ritual" />
                </div>
              </div>
            </div>
            
            {/* The V Emblem Background */}
            <div className="absolute -top-12 -left-12 w-48 h-48 bg-rose-50 rounded-full -z-10 opacity-50"></div>
            <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-slate-50 rounded-full -z-10 opacity-50"></div>
          </div>

          <div className="order-1 lg:order-2 space-y-10">
            <div>
              <h4 className="text-rose-400 font-bold uppercase tracking-[0.5em] text-xs mb-6 flex items-center">
                <span className="w-8 h-[1px] bg-rose-300 mr-4"></span>
                The Heritage
              </h4>
              <h2 className="text-5xl md:text-7xl font-bold text-slate-900 leading-[1.1] mb-8">
                Where Science <br /> 
                <span className="italic font-light text-rose-300">Meets Artistry.</span>
              </h2>
            </div>
            
            <p className="text-xl text-slate-500 font-light leading-relaxed">
              At Velora, we don't just provide treatments; we curate personalized journeys of rejuvenation. Established in 2018, our flagship sanctuary in Colombo has become the benchmark for luxury boutique beauty.
            </p>

            <div className="grid grid-cols-2 gap-10">
              <div className="space-y-3">
                <span className="text-3xl font-serif text-slate-900">01.</span>
                <h5 className="font-bold text-sm uppercase tracking-widest text-rose-500">Global Mastery</h5>
                <p className="text-xs text-slate-400 font-light leading-relaxed">Our specialists are trained in Paris and London to bring you global trends.</p>
              </div>
              <div className="space-y-3">
                <span className="text-3xl font-serif text-slate-900">02.</span>
                <h5 className="font-bold text-sm uppercase tracking-widest text-rose-500">Pure Formulations</h5>
                <p className="text-xs text-slate-400 font-light leading-relaxed">We exclusively use organic, ethically sourced botanical elixirs.</p>
              </div>
            </div>

            {/* Fixed Button Hover: Text color changed to rose-100 on dark hover for maximum clarity */}
            <button className="relative group overflow-hidden px-12 py-5 rounded-full border border-slate-900 text-slate-900 font-bold text-xs uppercase tracking-[0.3em] transition-all duration-500">
              <span className="absolute inset-0 w-0 bg-slate-900 group-hover:w-full transition-all duration-500 -z-10"></span>
              <span className="relative z-10 group-hover:text-rose-100 transition-colors duration-500">Explore Our Story</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
