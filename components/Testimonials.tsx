
import React from 'react';

export const Testimonials: React.FC = () => {
  const reviews = [
    {
      id: 1,
      name: "Elara Vance",
      role: "Philanthropist",
      text: "The Diamond Glow treatment is truly transformative. I've never experienced such personalized care in a boutique setting.",
      avatar: "https://i.pravatar.cc/150?u=a1"
    },
    {
      id: 2,
      name: "Julianna K.",
      role: "Creative Director",
      text: "Velora isn't just a salon, it's a creative ritual. The precision in their styling reflects a deep understanding of architecture.",
      avatar: "https://i.pravatar.cc/150?u=a2"
    },
    {
      id: 3,
      name: "Alexander Reed",
      role: "Entrepreneur",
      text: "Exceptional grooming for the modern gentleman. The atmosphere is quiet luxury at its finest. My go-to in Colombo.",
      avatar: "https://i.pravatar.cc/150?u=a3"
    }
  ];

  return (
    <section id="testimonials" className="py-32 bg-white overflow-hidden relative">
      <div className="absolute top-1/2 left-0 w-full h-px bg-slate-50 -z-10"></div>
      
      <div className="container mx-auto px-8">
        <div className="text-center mb-24">
          <h4 className="text-rose-400 font-bold uppercase tracking-[0.5em] text-xs mb-6">Curations</h4>
          <h2 className="text-5xl font-bold text-slate-900 italic serif">Voices of Velora</h2>
        </div>

        <div className="grid lg:grid-cols-3 gap-16">
          {reviews.map(review => (
            <div key={review.id} className="relative group">
              <div className="text-6xl text-rose-100 font-serif absolute -top-10 -left-6 opacity-50">“</div>
              <div className="relative z-10 space-y-8">
                <p className="text-2xl text-slate-700 font-light leading-[1.6] serif italic">
                  {review.text}
                </p>
                
                <div className="flex items-center space-x-5 pt-6">
                  <div className="relative">
                    <img src={review.avatar} className="w-16 h-16 rounded-full grayscale hover:grayscale-0 transition-all duration-700" alt={review.name} />
                    <div className="absolute inset-0 border border-rose-200 rounded-full scale-110"></div>
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 tracking-tight">{review.name}</h4>
                    <p className="text-[10px] text-rose-50 font-bold uppercase tracking-widest px-2 bg-rose-500 rounded-sm inline-block">{review.role}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
