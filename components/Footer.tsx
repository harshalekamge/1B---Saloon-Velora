
import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 pt-20 pb-10 text-white">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-20">
          <div className="col-span-1 md:col-span-2">
            <a href="#" className="flex items-center space-x-2 mb-8">
              <div className="w-12 h-12 bg-rose-500 rounded-full flex items-center justify-center text-white font-bold text-2xl shadow-lg border-2 border-slate-900">V</div>
              <span className="text-3xl font-bold tracking-tight">Velora <span className="font-light text-slate-400 italic">Saloon</span></span>
            </a>
            <p className="text-slate-400 font-light text-lg max-w-md leading-relaxed mb-10">
              Redefining the standards of luxury beauty in Sri Lanka. Our commitment is to your elegance, sanctuary, and confidence.
            </p>
            <div className="flex space-x-6">
              {['facebook', 'instagram', 'tiktok', 'youtube'].map(social => (
                <a key={social} href="#" className="w-12 h-12 rounded-full border border-slate-700 flex items-center justify-center hover:bg-rose-500 hover:border-rose-500 transition-all">
                  <i className={`fab fa-${social}`}></i>
                </a>
              ))}
            </div>
          </div>

          <div>
            <h5 className="text-lg font-bold mb-8 text-rose-400 uppercase tracking-widest">Navigation</h5>
            <ul className="space-y-4">
              {['Home', 'About Us', 'Services', 'Gallery', 'Bookings'].map(item => (
                <li key={item}><a href="#" className="text-slate-400 hover:text-white transition-colors font-light">{item}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h5 className="text-lg font-bold mb-8 text-rose-400 uppercase tracking-widest">Newsletter</h5>
            <p className="text-slate-400 font-light mb-6 text-sm">Join the elite circle for exclusive beauty insights.</p>
            <div className="flex space-x-2">
              <input type="email" placeholder="Email" className="bg-slate-800 border-none rounded-xl px-4 py-3 flex-1 text-sm focus:ring-1 focus:ring-rose-500 outline-none" />
              <button className="bg-rose-600 hover:bg-rose-700 text-white p-3 rounded-xl">
                <i className="fas fa-paper-plane"></i>
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-10 flex flex-col md:row justify-between items-center text-sm text-slate-500 font-light">
          <p>© 2025 Velora Saloon. All Rights Reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
