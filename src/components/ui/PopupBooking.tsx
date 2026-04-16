import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Calendar, MapPin, Zap } from 'lucide-react';
import { Button } from './Button';

export const PopupBooking = () => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const hasSeen = localStorage.getItem('hasSeenPopup');
    if (!hasSeen) {
      const timer = setTimeout(() => {
        setIsOpen(true);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleClose = () => {
    setIsOpen(false);
    localStorage.setItem('hasSeenPopup', 'true');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="absolute inset-0 bg-bg/80 backdrop-blur-sm"
          />
          
          <motion.div
            initial={{ scale: 0.9, y: 20, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.9, y: 20, opacity: 0 }}
            className="relative bg-bg border border-border p-8 md:p-12 rounded-[4px] max-w-2xl w-full shadow-2xl blueprint-bg"
          >
            <button
              onClick={handleClose}
              className="absolute top-6 right-6 text-gray-500 hover:text-fg transition-colors"
            >
              <X size={24} />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div className="space-y-8">
                <div>
                  <div className="badge mb-4">Priority Access</div>
                  <h2 className="text-4xl font-black uppercase tracking-tighter italic">First-Time <br /> <span className="text-brand">Restoration.</span></h2>
                </div>
                
                <p className="text-gray-500 text-sm leading-relaxed font-medium">
                  New clients receive a complimentary ceramic sealant upgrade ($5,000 value) on their first Full Reset booking.
                </p>

                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-brand/10 flex items-center justify-center">
                      <Zap size={14} className="text-brand" />
                    </div>
                    <span className="text-[10px] font-black uppercase tracking-widest">Free Ceramic Upgrade</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-brand/10 flex items-center justify-center">
                      <Calendar size={14} className="text-brand" />
                    </div>
                    <span className="text-[10px] font-black uppercase tracking-widest">Priority Slotting</span>
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <div className="space-y-2">
                  <label className="text-[9px] uppercase font-black text-gray-500 tracking-[0.2em]">Contact Name</label>
                  <input className="w-full bg-white/5 border border-border rounded-[4px] px-4 py-3 text-sm focus:border-brand outline-none" />
                </div>
                <div className="space-y-2">
                  <label className="text-[9px] uppercase font-black text-gray-500 tracking-[0.2em]">WhatsApp Number</label>
                  <input className="w-full bg-white/5 border border-border rounded-[4px] px-4 py-3 text-sm focus:border-brand outline-none" />
                </div>
                <div className="space-y-2">
                  <label className="text-[9px] uppercase font-black text-gray-500 tracking-[0.2em]">Location</label>
                  <div className="relative">
                    <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-brand w-4 h-4" />
                    <input className="w-full bg-white/5 border border-border rounded-[4px] pl-12 pr-4 py-3 text-sm focus:border-brand outline-none" />
                  </div>
                </div>
                <Button size="lg" className="w-full" onClick={handleClose}>Secure Discount</Button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
