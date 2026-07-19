import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, Heart, Award, Flame } from 'lucide-react';

export const StoreHero: React.FC = () => {
  return (
    <div className="relative overflow-hidden bg-bento-accent-light text-bento-brown rounded-[32px] my-6 p-8 md:p-12 border border-bento-accent flex flex-col justify-between shadow-xs">
      {/* Decorative large warm circles mimicking bento aesthetic */}
      <div className="absolute -right-10 -bottom-10 w-72 h-72 bg-bento-accent rounded-full opacity-15 pointer-events-none"></div>
      <div className="absolute -left-12 -top-12 w-48 h-48 bg-bento-brown-med rounded-full opacity-5 pointer-events-none"></div>

      <div className="relative z-10 max-w-2xl flex flex-col justify-center">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-2 px-3 py-1 bg-bento-brown text-bento-accent-light rounded-full text-xs font-bold uppercase tracking-wider w-fit mb-4"
        >
          <Flame className="w-3.5 h-3.5 text-bento-accent-light fill-current animate-pulse" />
          <span className="text-[10px] font-bold">Varian Terlaris & Selalu Fresh</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-3xl md:text-5xl font-black font-display leading-none tracking-tight text-bento-brown"
        >
          Kelembutan Sempurna <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-bento-brown to-bento-brown-med">
            Donat Kentang Kampar
          </span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-4 text-xs md:text-sm text-bento-brown-med/90 max-w-xl font-medium leading-relaxed"
        >
          Dibuat dari kentang pilihan terbaik yang menghasilkan tekstur donat super lembut, padat, dan empuk tahan lama. Dibalut glaze cokelat Belgia, keju parut premium, dan racikan legendaris khas Kampar.
        </motion.p>

        {/* Benefits cards styled elegantly with bento style */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-8 grid grid-cols-2 sm:grid-cols-3 gap-3 max-w-xl"
        >
          <div className="flex items-start gap-2.5 bg-white/40 border border-bento-accent/30 p-3 rounded-2xl">
            <div className="p-1.5 bg-bento-brown text-white rounded-lg shrink-0">
              <Sparkles className="w-3.5 h-3.5" />
            </div>
            <div>
              <p className="text-xs font-bold text-bento-brown">Kentang Asli</p>
              <p className="text-[9px] text-bento-brown-med/80 font-semibold mt-0.5">Lembut & empuk alami</p>
            </div>
          </div>

          <div className="flex items-start gap-2.5 bg-white/40 border border-bento-accent/30 p-3 rounded-2xl">
            <div className="p-1.5 bg-bento-brown text-white rounded-lg shrink-0">
              <Heart className="w-3.5 h-3.5" />
            </div>
            <div>
              <p className="text-xs font-bold text-bento-brown">Bahan Premium</p>
              <p className="text-[9px] text-bento-brown-med/80 font-semibold mt-0.5">Glaze premium kelas satu</p>
            </div>
          </div>

          <div className="col-span-2 sm:col-span-1 flex items-start gap-2.5 bg-white/40 border border-bento-accent/30 p-3 rounded-2xl">
            <div className="p-1.5 bg-bento-brown text-white rounded-lg shrink-0">
              <Award className="w-3.5 h-3.5" />
            </div>
            <div>
              <p className="text-xs font-bold text-bento-brown">Higienis & Fresh</p>
              <p className="text-[9px] text-bento-brown-med/80 font-semibold mt-0.5">Digoreng segar setiap hari</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
