import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../../lib/utils';
import { Search, Info, Award } from 'lucide-react';

const CATEGORIES = ['All', 'Luxury Sedan', 'Off-road SUV', 'Performance', 'Exterior Restoration'];

const ITEMS = [
  { id: 1, title: 'BMW M4 Restoration', cat: 'Performance', img: 'https://picsum.photos/seed/m4/600/600', techniques: ['3-Stage Polish', 'Ceramic Coat'] },
  { id: 2, title: 'G-Wagon Deep Clean', cat: 'Off-road SUV', img: 'https://picsum.photos/seed/gwagon/600/600', techniques: ['Underbody Seal', 'Mud Decon'] },
  { id: 3, title: 'Porsche 911 Showroom', cat: 'Performance', img: 'https://picsum.photos/seed/porsche/600/600', techniques: ['Carnauba Wax', 'Engine Detail'] },
  { id: 4, title: 'Range Rover Interior', cat: 'Off-road SUV', img: 'https://picsum.photos/seed/range/600/600', techniques: ['Leather Feed', 'Steam Sanitize'] },
  { id: 5, title: 'Mercedes S-Class', cat: 'Luxury Sedan', img: 'https://picsum.photos/seed/sclass/600/600', techniques: ['Paint Correction'] },
  { id: 6, title: 'Cloudy Headlights Fix', cat: 'Exterior Restoration', img: 'https://picsum.photos/seed/headlights/600/600', techniques: ['Sand & Polish', 'UV Seal'] },
];

export const GalleryGrid = () => {
  const [filter, setFilter] = useState('All');

  const filtered = ITEMS.filter(i => filter === 'All' || i.cat === filter);

  return (
    <div className="space-y-12">
      <div className="flex flex-wrap gap-4 border-b border-border pb-8">
        {CATEGORIES.map(cat => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={cn(
              "text-[10px] font-black uppercase tracking-[0.2em] px-6 py-2 border rounded-[4px] transition-all",
              filter === cat ? "bg-brand text-black border-brand" : "text-gray-500 border-border hover:border-gray-500"
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <AnimatePresence mode="popLayout">
          {filtered.map((item) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="group border border-border rounded-[4px] overflow-hidden bg-bg relative"
            >
              <div className="aspect-square relative overflow-hidden">
                <img 
                  src={item.img} 
                  alt={item.title} 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-bg to-transparent opacity-60" />
                
                <div className="absolute bottom-6 left-6 right-6 translate-y-4 group-hover:translate-y-0 transition-all opacity-0 group-hover:opacity-100">
                  <div className="flex flex-wrap gap-2 mb-4">
                    {item.techniques.map(t => (
                      <span key={t} className="text-[8px] font-black uppercase tracking-widest bg-brand text-black px-2 py-0.5 rounded-[2px]">{t}</span>
                    ))}
                  </div>
                  <h4 className="text-xl font-black uppercase text-white leading-none">{item.title}</h4>
                </div>
              </div>
              
              <div className="p-6 border-t border-border flex justify-between items-center bg-white/2">
                <span className="text-[10px] uppercase font-black tracking-widest text-gray-500">{item.cat}</span>
                <button className="text-brand hover:text-white transition-colors">
                  <Info size={16} />
                </button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
};
