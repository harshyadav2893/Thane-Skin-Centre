import React from 'react';

interface LogoProps {
  variant?: 'light' | 'dark' | 'white';
  className?: string;
}

export default function Logo({ variant = 'dark', className = '' }: LogoProps) {
  // Orange-red circle representing the skin/hair follicle cross section emblem.
  // We use our design-system --color-brand-coral (or a clean HEX counterpart for inline SVG precision)
  const coralColor = '#e0533c'; 
  
  return (
    <div className={`flex items-center gap-3 select-none ${className}`}>
      {/* Hair Follicle / Skin layers cross-section inline SVG emblem */}
      <div className="relative flex-shrink-0 w-10 h-10 transition-transform duration-300 hover:scale-105">
        <svg 
          viewBox="0 0 40 40" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg" 
          className="w-full h-full drop-shadow-sm"
        >
          {/* Main Logo Container Ring */}
          <circle cx="20" cy="20" r="18" fill={coralColor} />
          
          {/* Epidermis Surface Line */}
          <path 
            d="M8 15C13 13 16 17 20 15C24 13 27 16 32 15" 
            stroke="white" 
            strokeWidth="2.2" 
            strokeLinecap="round" 
          />
          
          {/* Hair Shaft & Root / Follicle Bulb */}
          <path 
            d="M24 6C23 11 21 16 19.5 22" 
            stroke="white" 
            strokeWidth="2.2" 
            strokeLinecap="round" 
          />
          
          {/* Hair Root / Follicle Bulb */}
          <path 
            d="M19.5 22C17.5 24.5 17 28.5 20.5 29.5C23.5 30.5 25.5 27.5 24.5 24.5C24 23 21 22.5 19.5 22Z" 
            fill="#ffeae6" 
            stroke="white" 
            strokeWidth="1.2" 
          />
          
          {/* Sebaceous gland lateral loop */}
          <path 
            d="M21 16.5C23.5 17.5 26.5 16 26.5 14C26.5 11.5 22.5 13 22 15.5" 
            stroke="white" 
            strokeWidth="1.5" 
            strokeLinecap="round" 
          />
          
          {/* Deep Dermis dermis cell representation */}
          <circle cx="12" cy="27" r="1.5" fill="white" opacity="0.8" />
          <circle cx="29" cy="25" r="1.5" fill="white" opacity="0.8" />
        </svg>
      </div>
      
      {/* Brand Title Text */}
      <div className="flex flex-col">
        <span className={`font-sans font-bold tracking-wider text-sm sm:text-base leading-none uppercase ${
          variant === 'light' 
            ? 'text-slate-800' 
            : variant === 'white' 
              ? 'text-white' 
              : 'text-slate-900'
        }`}>
          Thane Skin Centre
        </span>
        <span className={`font-sans text-[9px] uppercase tracking-widest mt-1 font-medium leading-none ${
          variant === 'white' ? 'text-teal-200' : 'text-[#0e7490]'
        }`}>
          Complete Skin Care Solutions
        </span>
      </div>
    </div>
  );
}
