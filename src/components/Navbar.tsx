import React from 'react';
import { Sparkles, Clock, MapPin, Phone } from 'lucide-react';
import { STORE_NAME, STORE_HOURS, STORE_ADDRESS, ADMIN_PHONE } from '../data';

interface NavbarProps {
  onOpenCart: () => void;
  cartCount: number;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenCart, cartCount }) => {
  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-bento-border shadow-xs transition-all">
      {/* Top micro bar for store metadata */}
      <div className="bg-bento-bg text-bento-brown-med py-1.5 px-4 text-xs font-semibold border-b border-bento-border">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-1.5 text-center md:text-left">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-bento-accent" />
              {STORE_HOURS}
            </span>
            <span className="hidden sm:flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-bento-accent" />
              {STORE_ADDRESS}
            </span>
          </div>
          <div className="flex items-center gap-3">
            <a 
              href={`https://wa.me/62${ADMIN_PHONE.substring(1)}`} 
              target="_blank" 
              rel="noopener noreferrer"
              className="hover:text-bento-accent transition-colors flex items-center gap-1"
            >
              <Phone className="w-3 h-3 text-emerald-600 fill-emerald-600" />
              CS WA: <span className="font-mono">{ADMIN_PHONE}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main navigation header */}
      <div className="max-w-6xl mx-auto px-4 py-3.5 flex justify-between items-center">
        {/* Branding logo */}
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 bg-bento-accent rounded-xl flex items-center justify-center text-white shadow-md shadow-amber-500/10 transform rotate-3 hover:rotate-0 transition-transform duration-300">
            <span className="text-xl font-bold font-display">D</span>
          </div>
          <div>
            <h1 className="text-xl font-black font-display text-bento-brown flex items-center gap-1.5 leading-none">
              {STORE_NAME}
              <Sparkles className="w-4 h-4 text-bento-accent animate-pulse" />
            </h1>
            <p className="text-[10px] text-bento-brown-med font-bold tracking-widest uppercase mt-0.5">Donat Kentang Premium</p>
          </div>
        </div>

        {/* Action Button: Cart */}
        <button
          id="cart-header-button"
          onClick={onOpenCart}
          className="relative flex items-center gap-2 px-5 py-2 bg-bento-brown hover:bg-bento-brown-med text-white font-bold text-xs rounded-full uppercase tracking-widest transition-all hover:scale-105 active:scale-95 shadow-md shadow-amber-950/10 cursor-pointer"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2.2}
            stroke="currentColor"
            className="w-4 h-4"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007ZM8.625 10.5a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm7.5 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z"
            />
          </svg>
          <span>{cartCount} Item</span>
        </button>
      </div>
    </header>
  );
};
