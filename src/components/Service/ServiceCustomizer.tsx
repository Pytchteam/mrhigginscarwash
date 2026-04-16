import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Check, Plus, Info, Zap, Droplets, Shield, Search } from 'lucide-react';
import { cn } from '../../lib/utils';
import { Button } from '../ui/Button';

const ADD_ONS = [
  { id: 'engine', name: 'Engine Bay Restoration', price: 3500, icon: Zap, desc: 'Deep degrease and steam sanitation of engine components.' },
  { id: 'headlight', name: 'Headlight Polishing', price: 2500, icon: Search, desc: 'Removal of oxidation and UV sealant application.' },
  { id: 'leather', name: 'Leather Conditioning', price: 4000, icon: Shield, desc: 'Premium pH-balanced treatment for sensitive hides.' },
  { id: 'odor', name: 'Odor Elimination', price: 3000, icon: Droplets, desc: 'Ozone treatment to kill bacteria and refresh vents.' },
];

export const ServiceCustomizer = () => {
  const [selectedAddOns, setSelectedAddOns] = useState<string[]>([]);
  const basePrice = 15000;

  const toggleAddOn = (id: string) => {
    setSelectedAddOns(prev => 
      prev.includes(id) ? prev.filter(a => a !== id) : [...prev, id]
    );
  };

  const totalPrice = basePrice + ADD_ONS
    .filter(a => selectedAddOns.includes(a.id))
    .reduce((sum, a) => sum + a.price, 0);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[1fr_400px] border border-border rounded-[4px] overflow-hidden bg-bg">
      <div className="p-8 md:p-12 border-b lg:border-b-0 lg:border-r border-border">
        <div className="mb-12">
          <p className="text-brand text-[11px] uppercase tracking-[0.3em] font-black mb-4">Precision Selection</p>
          <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter italic">Build Your <br /> <span className="text-brand">Reset.</span></h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {ADD_ONS.map((addon) => {
            const isSelected = selectedAddOns.includes(addon.id);
            return (
              <motion.div
                key={addon.id}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => toggleAddOn(addon.id)}
                className={cn(
                  "p-6 border rounded-[4px] cursor-pointer transition-all group relative overflow-hidden",
                  isSelected ? "border-brand bg-brand/5" : "border-border hover:border-gray-600"
                )}
              >
                <div className="flex items-start justify-between mb-4">
                  <addon.icon className={cn("w-6 h-6", isSelected ? "text-brand" : "text-gray-500")} />
                  {isSelected ? (
                    <div className="w-5 h-5 bg-brand rounded-full flex items-center justify-center">
                      <Check className="text-black w-3 h-3" />
                    </div>
                  ) : (
                    <div className="w-5 h-5 border border-border rounded-full flex items-center justify-center group-hover:border-brand">
                      <Plus className="text-gray-500 w-3 h-3 group-hover:text-brand" />
                    </div>
                  )}
                </div>
                <h3 className="font-black uppercase text-sm mb-2">{addon.name}</h3>
                <p className="text-[10px] text-gray-500 uppercase font-bold tracking-widest">+ ${addon.price.toLocaleString()}</p>
                
                <p className="mt-4 text-[11px] text-gray-600 leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity">
                  {addon.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>

      <div className="p-8 md:p-12 bg-white/2 flex flex-col">
        <div className="flex-1 space-y-8">
          <div className="space-y-4">
            <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-gray-500">Service Estimate</h4>
            <div className="flex justify-between items-end border-b border-border pb-4">
              <span className="text-sm uppercase font-black">Full Reset Base</span>
              <span className="text-xl font-black">${basePrice.toLocaleString()}</span>
            </div>
            <AnimatePresence>
              {selectedAddOns.map(id => {
                const addon = ADD_ONS.find(a => a.id === id);
                return (
                  <motion.div
                    key={id}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="flex justify-between items-center text-brand"
                  >
                    <span className="text-[10px] uppercase font-bold tracking-widest">{addon?.name}</span>
                    <span className="text-sm font-black">+ ${addon?.price.toLocaleString()}</span>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t-2 border-brand">
          <div className="flex justify-between items-center mb-8">
            <span className="text-sm uppercase font-black text-gray-500">Total Investment</span>
            <div className="text-right">
              <div className="text-4xl font-black">${totalPrice.toLocaleString()}</div>
              <div className="text-[9px] text-brand uppercase font-black tracking-widest">JMD Estimated</div>
            </div>
          </div>
          <Button size="xl" className="w-full">Initialize Booking</Button>
          <p className="text-[10px] text-gray-500 text-center mt-6 uppercase tracking-widest font-black italic">
            *Final quote provided upon technical inspection.
          </p>
        </div>
      </div>
    </div>
  );
};
