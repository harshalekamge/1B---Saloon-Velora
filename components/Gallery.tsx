
import React from 'react';

const galleryImages = [
  { id: 1, url: 'https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&q=80&w=1200', title: 'The Sanctuary', category: 'Interior', gridClass: 'md:col-span-2 md:row-span-2' },
  { id: 2, url: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&q=80&w=800', title: 'Bridal Couture', category: 'Styling', gridClass: 'md:col-span-1 md:row-span-1' },
  { id: 3, url: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&q=80&w=800', title: 'Artisan Nails', category: 'Aesthetics', gridClass: 'md:col-span-1 md:row-span-1' },
  { id: 4, url: 'https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&q=80&w=1200', title: 'Skin Rituals', category: 'Facial', gridClass: 'md:col-span-2 md:row-span-1' },
  { id: 5, url: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=800', title: 'Zen Moments', category: 'Wellness', gridClass: 'md:col-span-1 md:row-span-1' },
  { id: 6, url: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&q=80&w=800', title: 'High-Fashion Cut', category: 'Hair', gridClass: 'md:col-span-1 md:row-span-1' },
  { id: 7, url: 'https://images.unsplash.com/photo-1596178065887-1198b6148b2b?auto=format&fit=crop&q=80&w=800', title: 'Luxury Elixirs', category: 'Products', gridClass: 'md:col-span-1 md:row-span-1' },
  { id: 8, url: 'https://images.unsplash.com/photo-1520194462974-ad6d2a2c2b85?auto=format&fit=crop&q=80&w=1200', title: 'Bespoke Balayage', category: 'Color', gridClass: 'md:col-span-2 md:row-span-1' },
  { id: 9, url: 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&q=80&w=800', title: 'Glow Artistry', category: 'Makeup', gridClass: 'md:col-span-1 md:row-span-1' },
  { id: 10, url: 'https://images.unsplash.com/photo-1519415510236-85592ac59c63?auto=format&fit=crop&q=80&w=1200', title: 'Aesthetic Focus', category: 'Beauty', gridClass: 'md:col-span-1 md:row-span-1' },
  { id: 11, url: 'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?auto=format&fit=crop&q=80&w=1200', title: 'Velvet Glow', category: 'Skin', gridClass: 'md:col-span-1 md:row-span-1' },
  { id: 12, url: 'https://images.unsplash.com/photo-1595475241949-0f024bd1716b?auto=format&fit=crop&q=80&w=1200', title: 'Modern Muse', category: 'Editorial', gridClass: 'md:col-span-2 md:row-span-2' },
];

export const Gallery: React.FC = () => {
  return (
    <section id="gallery" className="py-32 bg-slate-900 overflow-hidden text-white scroll-mt-20">
      <div className="container mx-auto px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div className="max-w-xl">
            <h4 className="text-rose-400 font-bold uppercase tracking-[0.5em] text-xs mb-6">Visual Portfolio</h4>
            <h2 className="text-5xl md:text-7xl font-bold mb-6 italic serif">Velora In Frame</h2>
            <p className="text-slate-400 font-light text-lg leading-relaxed">
              Witness the intersection of avant-garde technique and timeless elegance. Each image captures a bespoke transformation.
            </p>
          </div>
          <a href="#booking" className="px-12 py-5 bg-rose-900 border border-rose-800 text-white rounded-full font-bold hover:bg-rose-800 transition-all uppercase tracking-[0.3em] text-[10px] mb-2 shadow-2xl">
            Experience It Live
          </a>
        </div>

        {/* Editorial Grid Layout - Expanded for more images */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 auto-rows-[350px]">
          {galleryImages.map((img) => (
            <div 
              key={img.id} 
              className={`relative group overflow-hidden rounded-[2.5rem] luxury-shadow bg-slate-800 border border-white/5 ${img.gridClass}`}
            >
              <img 
                src={img.url} 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 grayscale-[30%] group-hover:grayscale-0 opacity-80 group-hover:opacity-100" 
                alt={img.title} 
              />
              
              {/* Overlay with glassmorphism */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-10">
                <div className="translate-y-10 group-hover:translate-y-0 transition-transform duration-700">
                  <span className="text-rose-400 font-bold uppercase tracking-[0.4em] text-[9px] mb-2 block">{img.category}</span>
                  <h3 className="text-3xl font-bold mb-4">{img.title}</h3>
                  <div className="w-12 h-px bg-white/30"></div>
                </div>
              </div>
              
              {/* Corner Accent */}
              <div className="absolute top-6 right-6 w-8 h-8 rounded-full border border-white/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity delay-200">
                <i className="fas fa-plus text-[8px]"></i>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-24 flex flex-col items-center">
          <div className="h-px w-32 bg-gradient-to-r from-transparent via-rose-900 to-transparent mb-8"></div>
          <p className="text-slate-500 text-[10px] uppercase tracking-[0.8em] font-light text-center">Infinite Aesthetic Curation</p>
        </div>
      </div>
    </section>
  );
};
