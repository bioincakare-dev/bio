import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

const Header: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleAnchorClick = (href: string, e: React.MouseEvent) => {
    e.preventDefault();
    
    if (location.pathname === '/') {
      // Si estamos en la página principal, hacer scroll directo
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      // Si estamos en otra página, navegar a inicio y luego hacer scroll
      navigate('/');
      setTimeout(() => {
        const element = document.querySelector(href);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    }
  };

  const links = [
    { label: 'Inicio', href: '/', type: 'route' },
    { label: 'Dolencias', href: '/dolencias', type: 'route' },
    { label: 'Nosotros', href: '#nosotros', type: 'anchor' },
    { label: 'Productos', href: '#productos', type: 'anchor' },
    { label: 'Packs', href: '#packs', type: 'anchor' },
    { label: 'Contacto', href: '#contacto', type: 'anchor' }
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/80 backdrop-blur-md shadow-lg' : 'bg-transparent'
      }`}
    >
      <div className="container mx-auto relative flex items-center justify-center px-4 py-3">
        {/* Desktop Nav */}
        <nav className="hidden md:flex space-x-8">
          {links.map((link) => (
            link.type === 'route' ? (
              <Link
                key={link.href}
                to={link.href}
                className={`relative font-semibold text-sm lg:text-base tracking-wide uppercase ${scrolled ? 'text-gray-700 hover:text-emerald-600' : 'text-white hover:text-emerald-300 drop-shadow-[0_1px_2px_rgba(0,0,0,0.7)]'} transition-colors after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-0 after:bg-emerald-500 hover:after:w-full after:transition-all ${location.pathname === link.href ? 'text-emerald-600' : ''}`}
              >
                {link.label}
              </Link>
            ) : (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleAnchorClick(link.href, e)}
                className={`relative font-semibold text-sm lg:text-base tracking-wide uppercase ${scrolled ? 'text-gray-700 hover:text-emerald-600' : 'text-white hover:text-emerald-300 drop-shadow-[0_1px_2px_rgba(0,0,0,0.7)]'} transition-colors after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-0 after:bg-emerald-500 hover:after:w-full after:transition-all cursor-pointer`}
              >
                {link.label}
              </a>
            )
          ))}
        </nav>

        {/* Mobile button */}
        <button
          className="md:hidden absolute right-4 p-2 rounded text-green-600 hover:bg-green-50"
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
            link.type === 'route' ? (
              <Link
                key={link.href}
                to={link.href}
                className={`block px-6 py-4 text-gray-700 hover:bg-green-50 hover:text-green-600 ${location.pathname === link.href ? 'bg-emerald-50 text-emerald-600 font-semibold' : ''}`}
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ) : (
              <a
                key={link.href}
                href={link.href}
                className="block px-6 py-4 text-gray-700 hover:bg-green-50 hover:text-green-600 cursor-pointer"
                onClick={(e) => {
                  handleAnchorClick(link.href, e);
                  setOpen(false);
                }}
              >
                {link.label}
              </a>
            )
          ))}
        </div>
      )}
    </header>
  );
};

export default Header; 