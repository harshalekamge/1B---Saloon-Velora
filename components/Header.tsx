
import React from 'react';

interface HeaderProps {
  scrolled: boolean;
  isMenuOpen: boolean;
  setIsMenuOpen: (open: boolean) => void;
}

export const Header: React.FC<HeaderProps> = ({ scrolled, isMenuOpen, setIsMenuOpen }) => {
  const navLinks = [
    { name: 'Heritage', href: '#about' },
    { name: 'Rituals', href: '#services' },
    { name: 'Portfolio', href: '#gallery' },
    { name: 'Voices', href: '#testimonials' },
  ];

  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.replace('#', '');
    const elem = document.getElementById(targetId);
    
    if (elem) {
      const headerOffset = 100;
      const elementPosition = elem.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    } else if (href === '#home') {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    }
    setIsMenuOpen(false);
  };

  return (
    <header className={`fixed top-0 left-0 w-full z-50 transition-all duration-700 ${scrolled ? 'glass-nav py-3' : 'bg-transparent py-8'}`}>
      <div className="container mx-auto px-8 flex justify-between items-center">
        <a href="#home" onClick={(e) => handleScroll(e, '#home')} className="flex items-center space-x-3 group">
          <div className="relative">
            <div className="w-12 h-12 bg-slate-900 rounded-full flex items-center justify-center text-white font-bold text-xl shadow-xl transition-transform group-hover:rotate-[360deg] duration-1000">V</div>
            <div className="absolute inset-0 border border-rose-300 rounded-full scale-125 animate-pulse"></div>
          </div>
          <div className="flex flex-col">
            <span className={`text-2xl font-bold tracking-tighter ${scrolled ? 'text-slate-900' : 'text-slate-900'}`}>
              VELORA
            </span>
            <span className="text-[10px] tracking-[0.4em] font-light text-rose-400 uppercase leading-none">Saloon & Spa</span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center space-x-12">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              onClick={(e) => handleScroll(e, link.href)}
              className="text-[11px] font-semibold text-slate-600 hover:text-rose-500 transition-all uppercase tracking-[0.25em] relative group"
            >
              {link.name}
              <span className="absolute -bottom-2 left-0 w-0 h-[1px] bg-rose-300 transition-all group-hover:w-full"></span>
            </a>
          ))}
          <a 
            href="#booking" 
            onClick={(e) => handleScroll(e, '#booking')}
            className="px-10 py-3.5 border border-slate-900 text-slate-900 hover:bg-slate-900 hover:text-white rounded-full text-[11px] font-bold uppercase tracking-widest transition-all duration-500"
          >
            Reservation
          </a>
        </nav>

        {/* Mobile Toggle */}
        <button 
          className="lg:hidden text-slate-900 focus:outline-none" 
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <div className="w-8 flex flex-col items-end space-y-1.5">
            <span className={`h-0.5 bg-slate-900 transition-all duration-300 ${isMenuOpen ? 'w-8 rotate-45 translate-y-2' : 'w-8'}`}></span>
            <span className={`h-0.5 bg-slate-900 transition-all duration-300 ${isMenuOpen ? 'opacity-0' : 'w-5'}`}></span>
            <span className={`h-0.5 bg-slate-900 transition-all duration-300 ${isMenuOpen ? 'w-8 -rotate-45 -translate-y-2' : 'w-3'}`}></span>
          </div>
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`fixed inset-0 bg-white z-40 transition-all duration-700 lg:hidden flex flex-col items-center justify-center space-y-10 ${isMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
        <div className="absolute top-10 left-10 text-4xl font-serif italic text-rose-100">Velora</div>
        {navLinks.map((link, idx) => (
          <a 
            key={link.name} 
            href={link.href} 
            onClick={(e) => handleScroll(e, link.href)}
            className={`text-4xl font-bold text-slate-800 hover:text-rose-500 transition-all transform ${isMenuOpen ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}
            style={{ transitionDelay: `${idx * 100}ms` }}
          >
            {link.name}
          </a>
        ))}
        <a 
          href="#booking" 
          onClick={(e) => handleScroll(e, '#booking')}
          className="px-12 py-5 bg-slate-900 text-white rounded-full text-lg font-bold shadow-2xl tracking-widest"
        >
          BOOK NOW
        </a>
      </div>
    </header>
  );
};
