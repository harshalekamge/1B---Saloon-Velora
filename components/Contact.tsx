
import React from 'react';

export const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-24 bg-slate-50">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-3 gap-12">
          <div className="bg-white p-12 rounded-[2.5rem] shadow-sm hover:shadow-xl transition-all border border-slate-100 text-center">
            <div className="w-20 h-20 bg-rose-50 rounded-full flex items-center justify-center mx-auto mb-8">
              <i className="fas fa-phone text-3xl text-rose-500"></i>
            </div>
            <h4 className="text-2xl font-bold mb-4 text-slate-900">Call Concierge</h4>
            <p className="text-slate-500 mb-6 font-light">Available for elite consulting and direct booking.</p>
            <a href="tel:+94771234567" className="text-xl font-bold text-rose-600 hover:text-rose-700 transition-colors">+94 77 123 4567</a>
          </div>

          <div className="bg-white p-12 rounded-[2.5rem] shadow-sm hover:shadow-xl transition-all border border-slate-100 text-center">
            <div className="w-20 h-20 bg-rose-50 rounded-full flex items-center justify-center mx-auto mb-8">
              <i className="fas fa-envelope text-3xl text-rose-500"></i>
            </div>
            <h4 className="text-2xl font-bold mb-4 text-slate-900">Digital Lounge</h4>
            <p className="text-slate-500 mb-6 font-light">Send us your queries and inspiration photos.</p>
            <a href="mailto:hello@velorasaloon.com" className="text-xl font-bold text-rose-600 hover:text-rose-700 transition-colors">hello@velora.com</a>
          </div>

          <div className="bg-white p-12 rounded-[2.5rem] shadow-sm hover:shadow-xl transition-all border border-slate-100 text-center">
            <div className="w-20 h-20 bg-rose-50 rounded-full flex items-center justify-center mx-auto mb-8">
              <i className="fas fa-map-marker-alt text-3xl text-rose-500"></i>
            </div>
            <h4 className="text-2xl font-bold mb-4 text-slate-900">Visit Sanctuary</h4>
            <p className="text-slate-500 mb-6 font-light">Experience luxury in the heart of Colombo.</p>
            <p className="text-xl font-bold text-rose-600">Colombo 07, Sri Lanka</p>
          </div>
        </div>
      </div>
    </section>
  );
};
