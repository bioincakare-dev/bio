import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const Header: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const links = [
    { label: 'Inicio', href: '#inicio' },
    { label: 'Nosotros', href: '#nosotros' },
    { label: 'Productos', href: '#productos' },
    { label: 'Packs', href: '#packs' },
    { label: 'Contacto', href: '#contacto' }
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/80 backdrop-blur-md shadow-lg' : 'bg-transparent'
      }`}
    >
      <div className="container mx-auto flex items-center justify-between px-4 py-3">
        {/* Brand (text) */}
        <a href="#inicio" className={`hidden md:inline-block text-3xl font-extrabold tracking-tight ${scrolled ? 'bg-gradient-to-r from-emerald-600 to-green-700 text-transparent bg-clip-text' : 'text-white'}`}>
          BioInkaCare
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex space-x-8">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`relative font-semibold text-sm lg:text-base tracking-wide uppercase ${scrolled ? 'text-gray-700 hover:text-emerald-600' : 'text-white hover:text-emerald-300 drop-shadow-[0_1px_2px_rgba(0,0,0,0.7)]'} transition-colors after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-0 after:bg-emerald-500 hover:after:w-full after:transition-all`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Mobile button */}
        <button
          className="md:hidden p-2 rounded text-green-600 hover:bg-green-50"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {open && (
        <div className="md:hidden bg-white border-t border-gray-100 shadow-lg">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="block px-6 py-4 text-gray-700 hover:bg-green-50 hover:text-green-600"
              onClick={() => setOpen(false)}
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
};

export default Header; 