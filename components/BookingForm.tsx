
import React from 'react';

export const BookingForm: React.FC = () => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Thank you for choosing Velora! We will contact you shortly to confirm your luxury experience.");
  };

  return (
    <section id="booking" className="py-24 bg-white relative">
      <div className="container mx-auto px-6">
        <div className="bg-rose-900 rounded-[3rem] overflow-hidden shadow-2xl flex flex-col lg:flex-row">
          <div className="lg:w-2/5 p-12 lg:p-20 text-white flex flex-col justify-center">
            <h2 className="text-4xl md:text-6xl font-bold mb-8">Secure Your Moment.</h2>
            <p className="text-rose-100/70 font-light text-lg mb-10 leading-relaxed">
              Step into a world of tranquility. Fill out the form, and our concierge will handle the rest.
            </p>
            <div className="space-y-6">
              <div className="flex items-center space-x-6">
                <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center">
                  <i className="fas fa-clock text-rose-300"></i>
                </div>
                <div>
                  <h4 className="font-bold">Opening Hours</h4>
                  <p className="text-sm text-rose-100/50">Mon-Sat: 09:00 - 20:00</p>
                </div>
              </div>
              <div className="flex items-center space-x-6">
                <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center">
                  <i className="fas fa-map-marker-alt text-rose-300"></i>
                </div>
                <div>
                  <h4 className="font-bold">Elite Location</h4>
                  <p className="text-sm text-rose-100/50">167, Sri Jayawardenepura Kotte 10100</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:w-3/5 bg-white p-12 lg:p-20">
            <form onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-8">
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-500 uppercase">Full Name</label>
                <input required type="text" className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-100 focus:outline-none focus:ring-2 focus:ring-rose-400 focus:bg-white transition-all" placeholder="Enter name" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-500 uppercase">Email</label>
                <input required type="email" className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-100 focus:outline-none focus:ring-2 focus:ring-rose-400 focus:bg-white transition-all" placeholder="Enter email" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-500 uppercase">Service</label>
                <select className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-100 focus:outline-none focus:ring-2 focus:ring-rose-400 focus:bg-white transition-all appearance-none">
                  <option>Precision Styling</option>
                  <option>Glow Facials</option>
                  <option>Artisan Nails</option>
                  <option>Bridal Couture</option>
                  <option>Velvet Spa</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-500 uppercase">Preferred Date</label>
                <input required type="date" className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-100 focus:outline-none focus:ring-2 focus:ring-rose-400 focus:bg-white transition-all" />
              </div>
              <div className="md:col-span-2 space-y-2">
                <label className="text-sm font-bold text-slate-500 uppercase">Special Requirements</label>
                <textarea rows={4} className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-100 focus:outline-none focus:ring-2 focus:ring-rose-400 focus:bg-white transition-all" placeholder="Anything we should know?"></textarea>
              </div>
              <div className="md:col-span-2">
                <button type="submit" className="w-full py-5 bg-rose-600 text-white rounded-2xl font-bold shadow-xl shadow-rose-200 hover:bg-rose-700 hover:-translate-y-1 transition-all text-xl">
                  Confirm Booking
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
