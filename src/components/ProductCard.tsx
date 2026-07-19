import React from 'react';
import { motion } from 'motion/react';
import { Plus, Minus, ShoppingBag, Flame, Sparkles } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  cartQuantity: number;
  onAddToCart: () => void;
  onDecreaseCart: () => void;
}

export const formatRupiah = (value: number): string => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
};

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  cartQuantity,
  onAddToCart,
  onDecreaseCart,
}) => {
  // Let's color-code based on category for a playful Bento feel
  const getCategoryTheme = () => {
    switch (product.category) {
      case 'donat':
        return {
          cardBg: 'bg-white',
          badgeBg: 'bg-bento-orange-light/50 text-bento-brown-med',
        };
      case 'minuman':
        return {
          cardBg: 'bg-white',
          badgeBg: 'bg-bento-green-light/70 text-emerald-800',
        };
      case 'paket':
        return {
          cardBg: 'bg-white',
          badgeBg: 'bg-bento-accent-light/50 text-bento-brown',
        };
      default:
        return {
          cardBg: 'bg-white',
          badgeBg: 'bg-slate-100 text-slate-700',
        };
    }
  };

  const theme = getCategoryTheme();

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.3 }}
      className={`${theme.cardBg} rounded-[32px] border border-bento-border shadow-2xs hover:shadow-md transition-all flex flex-col overflow-hidden group h-full`}
    >
      {/* Product Image Stage */}
      <div className="relative overflow-hidden aspect-4/3 bg-bento-bg/50">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          referrerPolicy="no-referrer"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-bento-brown/25 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>

        {/* Status badges */}
        <div className="absolute top-3.5 left-3.5 flex flex-col gap-1.5 z-10">
          {product.isPopular && (
            <span className="flex items-center gap-1 px-3 py-1 bg-bento-accent text-white text-[10px] font-black uppercase tracking-widest rounded-full shadow-sm">
              <Flame className="w-3 h-3 fill-current animate-pulse" />
              BEST SELLER
            </span>
          )}
          {product.isNew && (
            <span className="flex items-center gap-1 px-3 py-1 bg-emerald-600 text-white text-[10px] font-black uppercase tracking-widest rounded-full shadow-sm">
              <Sparkles className="w-3 h-3 fill-current" />
              BARU
            </span>
          )}
        </div>
      </div>

      {/* Product Details */}
      <div className="p-5 flex-1 flex flex-col">
        {/* Category & Tags Row */}
        <div className="flex flex-wrap items-center gap-1.5 mb-2">
          <span className={`text-[9px] font-black uppercase tracking-wider ${theme.badgeBg} px-2.5 py-0.5 rounded-full`}>
            {product.category === 'donat' ? 'Donat' : product.category === 'minuman' ? 'Minuman' : 'Paket'}
          </span>
          {product.tags?.map((tag, idx) => (
            <span key={idx} className="text-[9px] text-bento-brown-med/80 bg-bento-bg/80 px-2.5 py-0.5 rounded-full border border-bento-border/40 font-semibold">
              {tag}
            </span>
          ))}
        </div>

        {/* Title */}
        <h3 className="font-display font-black text-bento-brown text-base md:text-lg tracking-tight group-hover:text-bento-accent transition-colors leading-snug">
          {product.name}
        </h3>

        {/* Description */}
        <p className="text-bento-brown-med/80 text-xs mt-2 leading-relaxed flex-1 line-clamp-2 md:line-clamp-3 font-medium">
          {product.description}
        </p>

        {/* Footer Area: Price & Add button */}
        <div className="mt-5 pt-4 border-t border-bento-border/40 flex items-center justify-between gap-2">
          <div>
            <p className="text-[9px] text-bento-brown-med/60 uppercase tracking-widest font-bold">Harga</p>
            <p className="font-display text-base font-black text-bento-brown">
              {formatRupiah(product.price)}
            </p>
          </div>

          {/* Interactive button logic */}
          {cartQuantity > 0 ? (
            <div className="flex items-center gap-2 bg-bento-bg border border-bento-border p-1 rounded-2xl">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onDecreaseCart();
                }}
                className="w-8 h-8 bg-white hover:bg-red-50 text-red-600 rounded-xl flex items-center justify-center font-bold shadow-3xs transition-all cursor-pointer"
                title="Kurangi pesanan"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="font-mono font-black text-bento-brown text-sm px-1.5 min-w-[20px] text-center">
                {cartQuantity}
              </span>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onAddToCart();
                }}
                className="w-8 h-8 bg-bento-accent hover:bg-bento-accent/90 text-white rounded-xl flex items-center justify-center font-bold shadow-3xs transition-all cursor-pointer"
                title="Tambah pesanan"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            <button
              onClick={(e) => {
                e.stopPropagation();
                onAddToCart();
              }}
              className="flex items-center gap-1.5 px-4.5 py-2.5 bg-bento-brown hover:bg-bento-brown-med text-white font-black text-xs rounded-2xl shadow-sm transition-all hover:scale-102 active:scale-98 cursor-pointer uppercase tracking-widest"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Tambah</span>
            </button>
          )}
        </div>
      </div>
    </motion.div>
  );
};
