import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Trash2, Plus, Minus, Send, ShoppingBag, MapPin, ClipboardList, CheckCircle2 } from 'lucide-react';
import { CartItem, OrderForm, OrderType } from '../types';
import { formatRupiah } from './ProductCard';
import { ADMIN_PHONE } from '../data';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onAddToCart: (item: CartItem) => void;
  onDecreaseCart: (item: CartItem) => void;
  onRemoveFromCart: (item: CartItem) => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cartItems,
  onAddToCart,
  onDecreaseCart,
  onRemoveFromCart,
}) => {
  const [form, setForm] = useState<OrderForm>({
    name: '',
    phone: '',
    type: 'pickup',
    address: '',
    notes: '',
  });

  const [errors, setErrors] = useState<Partial<Record<keyof OrderForm, string>>>({});
  const [showPreview, setShowPreview] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    // Clear error
    if (errors[name as keyof OrderForm]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleTypeChange = (type: OrderType) => {
    setForm((prev) => ({ ...prev, type }));
    // If pickup, clear address error
    if (type === 'pickup') {
      setErrors((prev) => ({ ...prev, address: undefined }));
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Partial<Record<keyof OrderForm, string>> = {};
    if (!form.name.trim()) newErrors.name = 'Nama lengkap wajib diisi';
    if (!form.phone.trim()) {
      newErrors.phone = 'Nomor WhatsApp wajib diisi';
    } else if (!/^[0-9+ \-]{8,15}$/.test(form.phone.trim())) {
      newErrors.phone = 'Nomor HP tidak valid';
    }
    if (form.type === 'delivery' && !form.address.trim()) {
      newErrors.address = 'Alamat pengiriman wajib diisi';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const calculateTotal = () => {
    return cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  };

  // Convert "081234500747" -> "6281234500747"
  const getWhatsAppNumber = () => {
    let clean = ADMIN_PHONE.replace(/\D/g, '');
    if (clean.startsWith('0')) {
      clean = '62' + clean.slice(1);
    }
    return clean;
  };

  const generateWhatsAppMessage = () => {
    let itemLines = '';
    cartItems.forEach((item) => {
      const lineTotal = item.product.price * item.quantity;
      itemLines += `${item.quantity}x ${item.product.name} - ${formatRupiah(lineTotal)}\n`;
    });

    const tipeString = form.type === 'delivery' ? 'Dikirim (Delivery)' : 'Ambil di Tempat (Pickup)';
    const addressLine = form.type === 'delivery' ? `\nAlamat: ${form.address}` : '';
    const notesLine = form.notes.trim() ? `\nCatatan: ${form.notes}` : '';

    return `Halo *Donat Kampar*, saya ingin memesan:
${itemLines}*Total Pesanan: ${formatRupiah(calculateTotal())}*

*Data Pemesan:*
Nama: ${form.name}
No. HP: ${form.phone}
Tipe: ${tipeString}${addressLine}${notesLine}

Mohon informasi total biaya beserta ongkirnya. Terima kasih!`;
  };

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) {
      // Find first error and scroll/alert gently
      return;
    }

    const message = generateWhatsAppMessage();
    const waUrl = `https://wa.me/${getWhatsAppNumber()}?text=${encodeURIComponent(message)}`;
    window.open(waUrl, '_blank');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
          />

          {/* Drawer Container */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 220 }}
            className="fixed top-0 right-0 z-50 w-full max-w-md h-full bg-bento-bg shadow-2xl flex flex-col border-l border-bento-border"
          >
            {/* Header */}
            <div className="bg-white px-5 py-4 border-b border-bento-border flex justify-between items-center shrink-0">
              <div className="flex items-center gap-2">
                <div className="p-2 bg-bento-orange-light/40 rounded-xl text-bento-brown">
                  <ShoppingBag className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display font-black text-bento-brown text-lg">Keranjang Belanja</h3>
                  <p className="text-[11px] text-bento-brown-med font-semibold">Review pesanan & data pengiriman</p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="p-1.5 hover:bg-bento-orange-light/30 rounded-xl text-bento-brown-med hover:text-bento-brown transition-colors cursor-pointer"
                title="Tutup keranjang"
              >
                <X className="w-5.5 h-5.5" />
              </button>
            </div>

            {/* Content Stage */}
            <div className="flex-1 overflow-y-auto p-5 space-y-6">
              {cartItems.length === 0 ? (
                /* Empty state */
                <div className="h-full flex flex-col items-center justify-center text-center py-12 px-4 space-y-4">
                  <div className="w-20 h-20 bg-bento-accent-light/50 rounded-full flex items-center justify-center text-bento-brown">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth={1.5}
                      stroke="currentColor"
                      className="w-10 h-10"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007ZM8.625 10.5a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm7.5 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z"
                      />
                    </svg>
                  </div>
                  <div className="space-y-1">
                    <h4 className="font-display font-black text-bento-brown text-base">Keranjang Kosong</h4>
                    <p className="text-bento-brown-med/80 text-xs max-w-xs leading-relaxed font-medium">
                      Silakan pilih donat empuk dan minuman segar terfavorit Anda di katalog menu kami terlebih dahulu.
                    </p>
                  </div>
                  <button
                    onClick={onClose}
                    className="px-5 py-2.5 bg-bento-brown hover:bg-bento-brown-med text-white text-xs font-bold rounded-full uppercase tracking-wider cursor-pointer"
                  >
                    Mulai Belanja
                  </button>
                </div>
              ) : (
                /* Active state contents */
                <>
                  {/* Cart Items List */}
                  <div className="space-y-3">
                    <div className="flex justify-between items-center border-b border-bento-border/50 pb-2">
                      <span className="text-xs font-black uppercase text-bento-brown-med tracking-wider">Daftar Menu</span>
                      <span className="text-[11px] font-bold text-bento-brown bg-bento-accent-light/50 px-2.5 py-0.5 rounded-full">
                        {cartItems.length} Item
                      </span>
                    </div>

                    <div className="space-y-2.5">
                      {cartItems.map((item) => (
                        <motion.div
                          layout
                          key={item.product.id}
                          className="bg-white border border-bento-border p-3 rounded-2xl flex items-center gap-3 shadow-3xs"
                        >
                          <img
                            src={item.product.image}
                            alt={item.product.name}
                            className="w-14 h-14 object-cover rounded-xl shrink-0 border border-bento-border/50"
                            referrerPolicy="no-referrer"
                          />
                          <div className="flex-1 min-w-0">
                            <h4 className="font-display font-bold text-bento-brown text-xs sm:text-sm truncate">
                              {item.product.name}
                            </h4>
                            <p className="text-[11px] font-display text-bento-brown-med mt-0.5 font-black">
                              {formatRupiah(item.product.price)}
                            </p>
                          </div>

                          {/* Increments */}
                          <div className="flex items-center gap-2">
                            <div className="flex items-center gap-1.5 bg-bento-bg border border-bento-border p-0.5 rounded-xl">
                              <button
                                onClick={() => onDecreaseCart(item)}
                                className="w-5.5 h-5.5 bg-white rounded-lg flex items-center justify-center text-red-600 hover:bg-red-50 shadow-3xs cursor-pointer transition-colors"
                              >
                                <Minus className="w-2.5 h-2.5" />
                              </button>
                              <span className="font-mono text-xs font-bold text-bento-brown w-4 text-center">
                                {item.quantity}
                              </span>
                              <button
                                onClick={() => onAddToCart(item)}
                                className="w-5.5 h-5.5 bg-bento-accent rounded-lg flex items-center justify-center text-white hover:bg-bento-accent/90 shadow-3xs cursor-pointer transition-colors"
                              >
                                <Plus className="w-2.5 h-2.5" />
                              </button>
                            </div>

                            {/* Trash Delete button */}
                            <button
                              onClick={() => onRemoveFromCart(item)}
                              className="p-1.5 hover:bg-red-50 text-bento-brown-med hover:text-red-600 rounded-lg transition-colors cursor-pointer"
                              title="Hapus menu"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  {/* Delivery & Data Form */}
                  <div className="space-y-4">
                    <div className="flex items-center gap-1.5 border-b border-bento-border/50 pb-2">
                      <ClipboardList className="w-4.5 h-4.5 text-bento-accent" />
                      <span className="text-xs font-black uppercase text-bento-brown-med tracking-wider">Data Pengiriman & Pemesan</span>
                    </div>

                    <form className="space-y-3.5">
                      {/* Name */}
                      <div>
                        <label className="block text-xs font-bold text-bento-brown mb-1 flex items-center gap-1">
                          Nama Pemesan <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="text"
                          name="name"
                          value={form.name}
                          onChange={handleInputChange}
                          placeholder="Masukkan nama lengkap Anda"
                          className={`w-full px-3.5 py-2.5 bg-white border rounded-xl text-xs sm:text-sm placeholder:text-bento-brown-med/40 focus:outline-none focus:ring-2 transition-all text-bento-brown font-medium ${
                            errors.name
                              ? 'border-red-400 focus:ring-red-200'
                              : 'border-bento-border focus:border-bento-accent focus:ring-amber-100'
                          }`}
                        />
                        {errors.name && <p className="text-[10px] text-red-500 font-medium mt-1">{errors.name}</p>}
                      </div>

                      {/* Phone */}
                      <div>
                        <label className="block text-xs font-bold text-bento-brown mb-1 flex items-center gap-1">
                          Nomor WhatsApp Anda <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="text"
                          name="phone"
                          value={form.phone}
                          onChange={handleInputChange}
                          placeholder="Contoh: 08123456789"
                          className={`w-full px-3.5 py-2.5 bg-white border rounded-xl text-xs sm:text-sm placeholder:text-bento-brown-med/40 focus:outline-none focus:ring-2 transition-all text-bento-brown font-medium ${
                            errors.phone
                              ? 'border-red-400 focus:ring-red-200'
                              : 'border-bento-border focus:border-bento-accent focus:ring-amber-100'
                          }`}
                        />
                        {errors.phone && <p className="text-[10px] text-red-500 font-medium mt-1">{errors.phone}</p>}
                      </div>

                      {/* Order Type Toggle */}
                      <div>
                        <label className="block text-xs font-bold text-bento-brown mb-1.5">Metode Pengiriman</label>
                        <div className="grid grid-cols-2 gap-2">
                          <button
                            type="button"
                            onClick={() => handleTypeChange('pickup')}
                            className={`flex items-center justify-center gap-2 py-2 px-3.5 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                              form.type === 'pickup'
                                ? 'bg-bento-brown border-bento-brown text-white shadow-sm'
                                : 'bg-white border-bento-border text-bento-brown-med hover:bg-bento-bg'
                            }`}
                          >
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              fill="none"
                              viewBox="0 0 24 24"
                              strokeWidth={2}
                              stroke="currentColor"
                              className="w-4.5 h-4.5"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M13.5 21v-7.5a.75.75 0 0 1 .75-.75h3a.75.75 0 0 1 .75.75V21m-4.5 0H2.36m11.14 0H18m0 0h3.64m-1.39 0V9.349M3.75 21V9.349m0 0a3.001 3.001 0 0 0 3.75-.615A2.993 2.993 0 0 0 9.75 9.75c.896 0 1.7-.393 2.25-1.016a2.993 2.993 0 0 0 2.25 1.016c.896 0 1.7-.393 2.25-1.015a3.001 3.001 0 0 0 3.75.614m-16.5 0a3.004 3.004 0 0 1-.621-4.72l1.189-1.19A1.5 1.5 0 0 1 5.378 3h13.243a1.5 1.5 0 0 1 1.06.44l1.19 1.189a3 3 0 0 1-.621 4.72M6.75 18h3.5a.75.75 0 0 0 .75-.75V13.5a.75.75 0 0 0-.75-.75h-3a.75.75 0 0 0-.75.75v3.75c0 .414.336.75.75.75Z"
                              />
                            </svg>
                            <span>Ambil di Toko</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => handleTypeChange('delivery')}
                            className={`flex items-center justify-center gap-2 py-2 px-3.5 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                              form.type === 'delivery'
                                ? 'bg-bento-brown border-bento-brown text-white shadow-sm'
                                : 'bg-white border-bento-border text-bento-brown-med hover:bg-bento-bg'
                            }`}
                          >
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              fill="none"
                              viewBox="0 0 24 24"
                              strokeWidth={2}
                              stroke="currentColor"
                              className="w-4.5 h-4.5"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M8.25 18.75a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 0 1-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m3 0h1.125a1.125 1.125 0 0 0 1.125-1.125V9.75M16.5 18.75h-6m1.5-11.25h3m-3.75 3.75h3.75m-.75 3h-7.5M15 5.25a3 3 0 0 0-3 3v3a3 3 0 0 0 3 3h4.062a.75.75 0 0 0 .53-.22l2.384-2.384a.75.75 0 0 0 .22-.53V8.25a3 3 0 0 0-3-3H15Z"
                              />
                            </svg>
                            <span>Kirim Alamat</span>
                          </button>
                        </div>
                      </div>

                      {/* Address Form Accordion */}
                      <AnimatePresence initial={false}>
                        {form.type === 'delivery' && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.25 }}
                            className="overflow-hidden"
                          >
                            <div className="pb-1">
                              <label className="block text-xs font-bold text-bento-brown mb-1 flex items-center gap-1">
                                <MapPin className="w-3.5 h-3.5 text-bento-accent" />
                                Alamat Lengkap <span className="text-red-500">*</span>
                              </label>
                              <textarea
                                name="address"
                                rows={2.5}
                                value={form.address}
                                onChange={handleInputChange}
                                placeholder="Tuliskan alamat lengkap pengiriman & patokan rumah Anda"
                                className={`w-full px-3.5 py-2.5 bg-white border rounded-xl text-xs sm:text-sm placeholder:text-bento-brown-med/40 focus:outline-none focus:ring-2 transition-all text-bento-brown font-medium ${
                                  errors.address
                                    ? 'border-red-400 focus:ring-red-200'
                                    : 'border-bento-border focus:border-bento-accent focus:ring-amber-100'
                                }`}
                              />
                              {errors.address && (
                                <p className="text-[10px] text-red-500 font-medium mt-1">{errors.address}</p>
                              )}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>

                      {/* Notes */}
                      <div>
                        <label className="block text-xs font-bold text-bento-brown mb-1">Catatan Khusus (Opsional)</label>
                        <textarea
                          name="notes"
                          rows={2}
                          value={form.notes}
                          onChange={handleInputChange}
                          placeholder="Contoh: Donat mesesnya dipisah ya, topping keju tebal."
                          className="w-full px-3.5 py-2.5 bg-white border border-bento-border focus:border-bento-accent focus:ring-amber-100 rounded-xl text-xs sm:text-sm placeholder:text-bento-brown-med/40 focus:outline-none focus:ring-2 transition-all text-bento-brown font-medium"
                        />
                      </div>
                    </form>
                  </div>

                  {/* Toggle Message Preview Box */}
                  <div className="border border-bento-border rounded-2xl bg-white p-3.5 space-y-2">
                    <button
                      type="button"
                      onClick={() => setShowPreview(!showPreview)}
                      className="flex items-center justify-between w-full text-xs font-bold text-bento-brown-med focus:outline-none cursor-pointer"
                    >
                      <span className="flex items-center gap-1.5">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 fill-emerald-100" />
                        Lihat Preview Format WhatsApp
                      </span>
                      <span className="text-[10px] font-mono text-bento-brown bg-bento-orange-light/50 border border-bento-border px-1.5 py-0.5 rounded">
                        {showPreview ? 'Sembunyikan' : 'Tampilkan'}
                      </span>
                    </button>

                    <AnimatePresence>
                      {showPreview && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden"
                        >
                          <div className="bg-bento-brown text-bento-orange-light p-3.5 rounded-xl text-[10px] font-mono whitespace-pre-wrap leading-relaxed mt-2 shadow-inner border border-bento-border select-all">
                            {generateWhatsAppMessage()}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </>
              )}
            </div>

            {/* Bottom cost layout & button */}
            {cartItems.length > 0 && (
              <div className="bg-white border-t border-bento-border p-5 shrink-0 space-y-4 shadow-sm">
                <div className="space-y-1.5">
                  <div className="flex justify-between items-center text-xs text-bento-brown-med">
                    <span>Subtotal</span>
                    <span className="font-display font-bold text-bento-brown">{formatRupiah(calculateTotal())}</span>
                  </div>
                  {form.type === 'delivery' && (
                    <div className="flex justify-between items-center text-xs text-bento-brown-med">
                      <span>Ongkos Kirim</span>
                      <span className="text-emerald-700 font-bold bg-bento-green-light/75 px-2 py-0.5 rounded-full text-[9px]">
                        Dihitung Admin WA
                      </span>
                    </div>
                  )}
                  <div className="flex justify-between items-center pt-2.5 border-t border-bento-border/40">
                    <span className="text-sm font-black text-bento-brown">Total Pembayaran</span>
                    <span className="font-display text-lg font-black text-bento-brown">
                      {formatRupiah(calculateTotal())}
                    </span>
                  </div>
                </div>

                <button
                  id="submit-wa-button"
                  onClick={handleCheckout}
                  className="w-full bg-[#128C7E] hover:bg-[#075E54] text-white py-3.5 px-4 rounded-xl font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 shadow-md transition-all hover:scale-[1.01] cursor-pointer"
                >
                  <Send className="w-4 h-4 fill-current" />
                  <span>Kirim Pesanan ke WA</span>
                </button>

                <p className="text-[9px] text-bento-brown-med/60 text-center font-bold">
                  Setelah diklik, Anda akan langsung diarahkan ke WhatsApp untuk mengirim pesanan secara otomatis.
                </p>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
