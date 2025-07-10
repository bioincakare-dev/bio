import React, { useEffect, useState } from 'react';
import { Leaf } from 'lucide-react';
import logoImg from './public/logo.jpeg';

// Helper component for animated letters
const AnimatedLetter: React.FC<{ letter: string; index: number }> = ({ letter, index }) => (
  <span
    style={{ animationDelay: `${index * 0.1}s` }}
    className="inline-block opacity-0 animate-fade-in-up"
  >
    {letter}
  </span>
);

// Add keyframes via Tailwind utilities layer (defined in global CSS)

const Preloader: React.FC = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1800);
    return () => clearTimeout(timer);
  }, []);

  if (!loading) return null;

  const brand = 'BioInkaCare';

  return (
    <div className="fixed inset-0 flex flex-col items-center justify-center bg-white z-[9999]">
      <div className="relative w-64 h-64 flex items-center justify-center mb-10">
        {/* Outer rotating ring */}
        <div className="absolute inset-0 rounded-full border-4 border-brand/30 animate-spin-slow" />
        {/* Inner counter-rotating ring */}
        <div className="absolute inset-6 rounded-full border-t-4 border-brand-light animate-spin-reverse-slow" />
        {/* Logo */}
        <img src={logoImg} alt="BioInka Logo" className="w-48 h-48 object-contain" />
      </div>
      {/* Brand name omitted as focus is logo */}

      {/* Progress bar */}
      <div className="w-56 h-1.5 bg-emerald-100 overflow-hidden rounded">
        <div className="h-full bg-gradient-to-r from-emerald-500 to-green-600 animate-loading-bar" />
      </div>
    </div>
  );
};

export default Preloader; 