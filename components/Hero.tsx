
import React from 'react';

export const Hero: React.FC = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-24 overflow-hidden">
      {/* Background Text Element */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[20vw] font-serif font-black text-slate-100 select-none -z-10 opacity-40 italic">
        Elegance
      </div>

      <div className="container mx-auto px-8 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-3/5 text-center lg:text-left animate-luxury">
            <div className="flex items-center space-x-4 mb-8 justify-center lg:justify-start">
              <span className="h-[1px] w-12 bg-rose-300"></span>
              <span className="text-rose-500 text-xs font-bold uppercase tracking-[0.4em]">Est. 2018 Boutique Salon</span>
            </div>
            
            <h1 className="text-6xl md:text-8xl xl:text-9xl font-bold leading-[0.9] text-slate-900 mb-10">
              Your Beauty <br />
              <span className="italic font-light serif text-rose-300">Redefined.</span>
            </h1>
            
            <p className="text-lg md:text-xl text-slate-500 max-w-lg mb-12 mx-auto lg:mx-0 leading-relaxed font-light">
              Enter a sanctuary where time slows down, and artisan mastery meets the science of modern aesthetics. 
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center lg:justify-start">
              <a href="#booking" className="px-12 py-6 bg-rose-900 hover:bg-rose-800 text-white rounded-full font-bold shadow-2xl transition-all duration-500 tracking-widest text-xs uppercase hover:scale-105 active:scale-95">
                Reserve Experience
              </a>
              <a href="#services" className="px-12 py-6 bg-transparent border border-slate-200 text-slate-900 rounded-full font-bold hover:bg-slate-50 transition-all text-xs tracking-widest uppercase flex items-center justify-center group">
                Rituals <i className="fas fa-chevron-right ml-3 text-[10px] group-hover:translate-x-1 transition-transform"></i>
              </a>
            </div>
          </div>

          <div className="lg:w-2/5 relative animate-luxury" style={{ animationDelay: '0.3s' }}>
            <div className="relative">
              {/* Main Image Frame - Ultra Luxury Salon Interior */}
              <div className="relative z-10 w-full rounded-t-[10rem] rounded-b-[2rem] overflow-hidden luxury-shadow aspect-[4/5] border-[12px] border-white">
                <img 
                  src="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=1000" 
                  alt="High-end Salon Interior" 
                  className="w-full h-full object-cover grayscale-[5%] hover:grayscale-0 transition-all duration-1000"
                />
              </div>
              
              {/* Accenting Floating Card */}
              <div className="absolute -bottom-10 -right-6 lg:-right-12 z-20 glass-card p-8 rounded-3xl shadow-2xl w-64 border border-rose-100/50 transform rotate-3 hover:rotate-0 transition-transform duration-700">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex -space-x-3">
                    {[1,2,3,4].map(i => (
                      <img key={i} src={`https://i.pravatar.cc/150?u=${i+100}`} className="w-10 h-10 rounded-full border-2 border-white" alt="Client" />
                    ))}
                  </div>
                  <div className="text-rose-500">
                    <i className="fas fa-certificate text-xl"></i>
                  </div>
                </div>
                <h4 className="font-bold text-slate-900 text-sm mb-1">Elite Membership</h4>
                <p className="text-[10px] text-slate-400 uppercase tracking-widest mb-4">Exclusive Benefits</p>
                <div className="h-1 w-full bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-rose-400 w-3/4"></div>
                </div>
              </div>
              
              {/* Abstract Gold Circles */}
              <div className="absolute -top-10 -left-10 w-40 h-40 border-2 border-rose-100 rounded-full -z-10 animate-[spin_20s_linear_infinite]"></div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-8 flex flex-col items-center space-y-4 opacity-50">
        <span className="text-[10px] uppercase tracking-[0.5em] rotate-90 translate-y-8">Scroll</span>
        <div className="w-[1px] h-20 bg-gradient-to-b from-rose-300 to-transparent"></div>
      </div>
    </section>
  );
};
