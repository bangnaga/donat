import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Search, Coffee, Percent, Heart, MapPin, Phone, Clock, MessageSquare, AlertCircle } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { StoreHero } from './components/StoreHero';
import { ProductCard } from './components/ProductCard';
import { CartDrawer } from './components/CartDrawer';
import { PRODUCTS, CATEGORIES, STORE_NAME, STORE_ADDRESS, STORE_HOURS, ADMIN_PHONE } from './data';
import { CartItem, Product } from './types';

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<string>('semua');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);

  // Load cart from localStorage on init
  useEffect(() => {
    const savedCart = localStorage.getItem('donat_kampar_cart');
    if (savedCart) {
      try {
        setCart(JSON.parse(savedCart));
      } catch (e) {
        console.error('Error parsing saved cart:', e);
      }
    }
  }, []);

  // Save cart to localStorage on changes
  const saveCart = (newCart: CartItem[]) => {
    setCart(newCart);
    localStorage.setItem('donat_kampar_cart', JSON.stringify(newCart));
  };

  const handleAddToCart = (product: Product) => {
    const existingIndex = cart.findIndex((item) => item.product.id === product.id);
    if (existingIndex > -1) {
      const updated = [...cart];
      updated[existingIndex].quantity += 1;
      saveCart(updated);
    } else {
      saveCart([...cart, { product, quantity: 1 }]);
    }
  };

  const handleDecreaseCart = (product: Product) => {
    const existingIndex = cart.findIndex((item) => item.product.id === product.id);
    if (existingIndex > -1) {
      const updated = [...cart];
      if (updated[existingIndex].quantity > 1) {
        updated[existingIndex].quantity -= 1;
        saveCart(updated);
      } else {
        // Remove item if quantity goes to 0
        updated.splice(existingIndex, 1);
        saveCart(updated);
      }
    }
  };

  const handleRemoveFromCart = (item: CartItem) => {
    const filtered = cart.filter((cartItem) => cartItem.product.id !== item.product.id);
    saveCart(filtered);
  };

  const handleDrawerAddToCart = (item: CartItem) => {
    handleAddToCart(item.product);
  };

  const handleDrawerDecreaseCart = (item: CartItem) => {
    handleDecreaseCart(item.product);
  };

  // Filter products based on selected category and search input query
  const filteredProducts = PRODUCTS.filter((product) => {
    const matchesCategory = selectedCategory === 'semua' || product.category === selectedCategory;
    const matchesSearch =
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.tags?.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const totalCartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  // Render Category Icons
  const renderCategoryIcon = (categoryId: string) => {
    switch (categoryId) {
      case 'semua':
        return <Sparkles className="w-4 h-4" />;
      case 'donat':
        return (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" className="w-4 h-4">
            <circle cx="12" cy="12" r="9" />
            <circle cx="12" cy="12" r="3.2" />
          </svg>
        );
      case 'minuman':
        return <Coffee className="w-4 h-4" />;
      case 'paket':
        return <Percent className="w-4 h-4" />;
      default:
        return <Sparkles className="w-4 h-4" />;
    }
  };

  return (
    <div className="min-h-screen bg-bento-bg text-bento-brown font-sans antialiased pb-20 md:pb-12">
      {/* Navbar Header */}
      <Navbar onOpenCart={() => setIsCartOpen(true)} cartCount={totalCartCount} />

      {/* Main Content Container */}
      <main className="max-w-6xl mx-auto px-4">
        {/* Banner Hero */}
        <StoreHero />

        {/* Categories Tabs & Search Input Box */}
        <div className="bg-white rounded-[32px] border border-bento-border p-5 shadow-xs mb-8 space-y-4">
          <div className="flex flex-col md:flex-row justify-between items-stretch md:items-center gap-4">
            {/* Category Tabs Container */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0 scrollbar-none shrink-0 -mx-4 px-4 md:mx-0 md:px-0">
              {CATEGORIES.map((category) => {
                const isActive = selectedCategory === category.id;
                return (
                  <button
                    key={category.id}
                    onClick={() => setSelectedCategory(category.id)}
                    className={`flex items-center gap-1.5 px-4.5 py-2.5 rounded-full text-xs font-black uppercase tracking-wider whitespace-nowrap transition-all duration-200 cursor-pointer ${
                      isActive
                        ? 'bg-bento-brown text-white shadow-md'
                        : 'bg-bento-bg text-bento-brown-med border border-bento-border/50 hover:bg-bento-orange-light/40 hover:text-bento-brown'
                    }`}
                  >
                    {renderCategoryIcon(category.id)}
                    <span>{category.name}</span>
                  </button>
                );
              })}
            </div>

            {/* Search Bar Input */}
            <div className="relative flex-1 max-w-md">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                <Search className="h-4 w-4 text-bento-brown-med/60" />
              </div>
              <input
                type="text"
                placeholder="Cari donat coklat, kopi susu..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-12 py-3 bg-bento-bg/80 border border-bento-border rounded-full text-xs sm:text-sm placeholder:text-bento-brown-med/40 text-bento-brown font-medium focus:outline-none focus:border-bento-accent focus:ring-2 focus:ring-bento-accent/10 transition-all"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute inset-y-0 right-0 pr-4 flex items-center text-bento-brown-med/70 hover:text-bento-brown text-xs font-bold cursor-pointer"
                >
                  Clear
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Section Title */}
        <div className="flex justify-between items-center mb-6">
          <div>
            <h3 className="text-xl font-black font-display text-bento-brown tracking-tight">
              {CATEGORIES.find((c) => c.id === selectedCategory)?.name || 'Semua Menu'}
            </h3>
            <p className="text-xs text-bento-brown-med/80 mt-0.5 font-medium">Pilih menu donat & minuman segar pilihan Anda</p>
          </div>
          <span className="text-xs font-display font-black text-bento-brown bg-bento-accent-light/50 border border-bento-border px-3 py-1.5 rounded-full">
            {filteredProducts.length} Menu
          </span>
        </div>

        {/* Products Grid Stage */}
        {filteredProducts.length === 0 ? (
          /* Empty state */
          <div className="bg-white border border-bento-border rounded-[32px] p-12 text-center flex flex-col items-center justify-center max-w-md mx-auto my-12">
            <div className="w-14 h-14 bg-bento-accent-light/40 text-bento-brown rounded-full flex items-center justify-center mb-4">
              <AlertCircle className="w-7 h-7" />
            </div>
            <h4 className="font-display font-black text-bento-brown text-base">Menu Tidak Ditemukan</h4>
            <p className="text-bento-brown-med/80 text-xs mt-2 leading-relaxed font-medium">
              Maaf, tidak ada menu "{searchQuery}" yang cocok di kategori ini. Silakan coba cari varian rasa yang lain.
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('semua');
              }}
              className="mt-5 px-5 py-2.5 bg-bento-brown hover:bg-bento-brown-med text-white text-xs font-bold rounded-full uppercase tracking-wider transition-all cursor-pointer"
            >
              Reset Filter
            </button>
          </div>
        ) : (
          <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            <AnimatePresence mode="popLayout">
              {filteredProducts.map((product) => {
                const cartItem = cart.find((item) => item.product.id === product.id);
                const quantity = cartItem ? cartItem.quantity : 0;
                return (
                  <ProductCard
                    key={product.id}
                    product={product}
                    cartQuantity={quantity}
                    onAddToCart={() => handleAddToCart(product)}
                    onDecreaseCart={() => handleDecreaseCart(product)}
                  />
                );
              })}
            </AnimatePresence>
          </motion.div>
        )}

        {/* How to Order Info Section */}
        <section className="bg-white border border-bento-border rounded-[32px] p-6 md:p-8 mb-16 shadow-3xs">
          <h3 className="text-lg md:text-xl font-black font-display text-bento-brown tracking-tight text-center mb-8">
            Langkah Mudah Pemesanan Donat Kampar
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
            {/* Step 1 */}
            <div className="flex flex-col items-center text-center space-y-3 p-4 bg-bento-bg/30 border border-bento-border/50 rounded-2xl">
              <div className="w-12 h-12 bg-bento-accent-light/50 border border-bento-accent/30 rounded-2xl flex items-center justify-center text-bento-brown font-black text-lg shadow-3xs font-display">
                1
              </div>
              <h4 className="font-display font-black text-sm text-bento-brown">Eksplorasi & Pilih Menu</h4>
              <p className="text-xs text-bento-brown-med/80 leading-relaxed max-w-xs font-medium">
                Pilih berbagai donat kentang premium, minuman segar, atau paket promo, lalu tambahkan ke keranjang belanja Anda.
              </p>
            </div>

            {/* Step 2 */}
            <div className="flex flex-col items-center text-center space-y-3 p-4 bg-bento-bg/30 border border-bento-border/50 rounded-2xl">
              <div className="w-12 h-12 bg-bento-accent-light/50 border border-bento-accent/30 rounded-2xl flex items-center justify-center text-bento-brown font-black text-lg shadow-3xs font-display">
                2
              </div>
              <h4 className="font-display font-black text-sm text-bento-brown">Lengkapi Formulir Kirim</h4>
              <p className="text-xs text-bento-brown-med/80 leading-relaxed max-w-xs font-medium">
                Masukkan nama, nomor WhatsApp Anda, tipe pengiriman (bisa ambil sendiri atau diantar ke alamat), dan catatan.
              </p>
            </div>

            {/* Step 3 */}
            <div className="flex flex-col items-center text-center space-y-3 p-4 bg-bento-green-light/20 border border-emerald-200 rounded-2xl">
              <div className="w-12 h-12 bg-bento-green-light/80 border border-emerald-300 rounded-2xl flex items-center justify-center text-emerald-800 font-black text-lg shadow-3xs font-display">
                3
              </div>
              <h4 className="font-display font-black text-sm text-emerald-900">Kirim Pesanan ke WhatsApp</h4>
              <p className="text-xs text-emerald-800/80 leading-relaxed max-w-xs font-medium">
                Klik tombol kirim ke WhatsApp, lalu chat admin Donat Kampar dengan draf menu terformat rapi secara otomatis.
              </p>
            </div>
          </div>
        </section>

        {/* Store Location Footer Area */}
        <section className="bg-bento-accent-light/30 text-bento-brown rounded-[32px] p-6 md:p-8 mb-12 flex flex-col md:flex-row justify-between items-center gap-6 border border-bento-accent">
          <div className="space-y-3.5 text-center md:text-left max-w-md">
            <h4 className="font-display font-black text-bento-brown text-lg flex items-center justify-center md:justify-start gap-1.5">
              Hubungi Kami & Alamat Toko
            </h4>
            <p className="text-xs text-bento-brown-med leading-relaxed font-semibold">
              Ingin memesan dalam jumlah besar (catering/pesta/acara) atau memiliki pertanyaan khusus? Hubungi tim admin CS kami secara langsung.
            </p>
            <div className="space-y-1.5 text-xs text-bento-brown-med">
              <p className="flex items-center gap-2 justify-center md:justify-start">
                <MapPin className="w-4 h-4 text-bento-accent shrink-0" />
                <span className="font-semibold">{STORE_ADDRESS}</span>
              </p>
              <p className="flex items-center gap-2 justify-center md:justify-start">
                <Clock className="w-4 h-4 text-bento-accent shrink-0" />
                <span className="font-semibold">{STORE_HOURS}</span>
              </p>
              <p className="flex items-center gap-2 justify-center md:justify-start font-mono">
                <Phone className="w-4 h-4 text-bento-accent shrink-0" />
                <span className="font-bold">WhatsApp: {ADMIN_PHONE}</span>
              </p>
            </div>
          </div>

          <div className="flex flex-col items-center md:items-end gap-3 w-full md:w-auto">
            <a
              href={`https://wa.me/62${ADMIN_PHONE.substring(1)}?text=${encodeURIComponent('Halo Donat Kampar, saya ingin bertanya tentang menu donat kentang...')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-6 py-3.5 bg-bento-brown hover:bg-bento-brown-med text-white font-black text-xs rounded-full uppercase tracking-widest flex items-center justify-center gap-2 shadow-md transition-all hover:scale-105 active:scale-95 cursor-pointer"
            >
              <MessageSquare className="w-4.5 h-4.5 fill-current" />
              <span>Tanya Admin via WA</span>
            </a>
            <p className="text-[10px] text-bento-brown-med/60 font-bold tracking-wider uppercase">Melayani pesan antar & ambil di tempat.</p>
          </div>
        </section>
      </main>

      {/* Floating Action Button (Melayang) for Mobile Cart Summary */}
      <AnimatePresence>
        {totalCartCount > 0 && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 50 }}
            id="floating-cart-button"
            onClick={() => setIsCartOpen(true)}
            className="fixed bottom-5 right-5 z-40 flex items-center gap-2 px-6 py-4 bg-bento-brown hover:bg-bento-brown-med text-white font-black text-xs uppercase tracking-widest rounded-full shadow-xl shadow-amber-950/20 transition-all hover:scale-105 active:scale-95 cursor-pointer"
          >
            <div className="relative">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2.5}
                stroke="currentColor"
                className="w-5 h-5"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007ZM8.625 10.5a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm7.5 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z"
                />
              </svg>
              <span className="absolute -top-2 -right-2.5 bg-bento-accent text-white border border-bento-accent text-[9px] font-mono font-bold w-5 h-5 rounded-full flex items-center justify-center shadow-xs">
                {totalCartCount}
              </span>
            </div>
            <span>Tinjau Keranjang ({totalCartCount})</span>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Cart Slider Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cart}
        onAddToCart={handleDrawerAddToCart}
        onDecreaseCart={handleDrawerDecreaseCart}
        onRemoveFromCart={handleRemoveFromCart}
      />

      {/* Elegant Humble Footer */}
      <footer className="border-t border-bento-border/50 bg-white py-6 text-center text-bento-brown-med/60 text-xs shrink-0 mt-auto">
        <p className="font-display font-bold text-bento-brown">© 2026 {STORE_NAME}. All Rights Reserved.</p>
        <p className="text-[10px] text-bento-brown-med/50 mt-1 font-medium">Donat Kentang Empuk, Lembut & Istimewa khas Kampar, Riau.</p>
      </footer>
    </div>
  );
}
