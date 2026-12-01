
import React, { useState } from 'react';
import { Service } from '../types';

const SERVICES: Service[] = [
  {
    id: 's1',
    title: 'Precision Couture Cut',
    category: 'hair',
    description: 'A bespoke architectural cut designed around your unique facial structure.',
    icon: 'fa-scissors',
    price: 'LKR 5,500'
  },
  {
    id: 's2',
    title: 'Diamond Glow Facial',
    category: 'skin',
    description: 'High-performance cellular renewal using crushed pearl and botanical stem cells.',
    icon: 'fa-gem',
    price: 'LKR 12,500'
  },
  {
    id: 's3',
    title: 'Artisan Gel Sculpting',
    category: 'nails',
    description: 'Hand-painted miniature art combined with Japanese silk strengthening.',
    icon: 'fa-wand-sparkles',
    price: 'LKR 6,500'
  },
  {
    id: 's4',
    title: 'Editorial Makeup',
    category: 'makeup',
    description: 'High-definition contouring and lighting techniques for camera-ready perfection.',
    icon: 'fa-palette',
    price: 'LKR 15,000'
  },
  {
    id: 's5',
    title: 'Royal Balinese Spa',
    category: 'wellness',
    description: 'Deep tissue therapy using heated volcanic stones and essential jasmine oil.',
    icon: 'fa-lotus',
    price: 'LKR 18,500'
  },
  {
    id: 's6',
    title: 'Silk Protein Therapy',
    category: 'hair',
    description: 'Intensive molecular repair for chemically treated hair using pure silk lipids.',
    icon: 'fa-feather-pointed',
    price: 'LKR 9,500'
  }
];

export const Services: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<'all' | Service['category']>('all');

  const categories: { label: string; value: typeof activeFilter }[] = [
    { label: 'Collection', value: 'all' },
    { label: 'Hair', value: 'hair' },
    { label: 'Skin', value: 'skin' },
    { label: 'Aesthetics', value: 'makeup' },
    { label: 'Wellness', value: 'wellness' },
  ];

  const filtered = activeFilter === 'all' 
    ? SERVICES 
    : SERVICES.filter(s => s.category === activeFilter);

  return (
    <section id="services" className="py-32 bg-slate-50 scroll-mt-20">
      <div className="container mx-auto px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-12">
          <div className="max-w-2xl">
            <h4 className="text-rose-400 font-bold uppercase tracking-[0.5em] text-xs mb-6">Our Rituals</h4>
            <h2 className="text-5xl md:text-6xl font-bold text-slate-900">Curated Collections</h2>
          </div>
          
          <div className="flex flex-wrap gap-4">
            {categories.map(cat => (
              <button
                key={cat.value}
                onClick={() => setActiveFilter(cat.value)}
                className={`px-8 py-3 rounded-full text-[10px] font-bold uppercase tracking-widest transition-all duration-500 border ${activeFilter === cat.value ? 'bg-slate-900 text-white border-slate-900 shadow-xl' : 'bg-transparent text-slate-400 border-slate-200 hover:border-rose-300'}`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {filtered.map((service, idx) => (
            <div 
              key={service.id} 
              className="group bg-white p-12 rounded-[3rem] border border-white hover-lift relative overflow-hidden flex flex-col h-full"
            >
              {/* Subtle Numbering */}
              <div className="absolute top-10 right-10 text-5xl font-serif text-slate-50 group-hover:text-rose-50 transition-colors">
                {idx + 1 < 10 ? `0${idx + 1}` : idx + 1}
              </div>

              <div className="w-14 h-14 bg-rose-50 rounded-2xl flex items-center justify-center mb-10 group-hover:bg-rose-500 transition-all duration-500">
                <i className={`fas ${service.icon} text-xl text-rose-400 group-hover:text-white`}></i>
              </div>

              <h3 className="text-2xl font-semibold text-slate-900 mb-3">{service.title}</h3>
              <p className="text-slate-500 mb-6">{service.description}</p>

              <div className="mt-auto flex items-center justify-between">
                <span className="font-bold text-slate-900">{service.price}</span>
                <button className="px-5 py-2 rounded-full bg-rose-500 text-white font-semibold transition-all hover:bg-rose-600">Book</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};