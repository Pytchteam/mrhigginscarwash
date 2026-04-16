import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Camera, Layers, Info } from 'lucide-react';
import BeforeAfterSlider from '../components/ui/BeforeAfterSlider';
import { cn } from '../lib/utils';
import { Button } from '../components/ui/Button';
import { Link } from 'react-router-dom';

const gallery = [
  { 
    id: 1, 
    category: 'Interior', 
    title: 'Leather Restoration', 
    desc: 'Deep extraction and conditioning on 10-year-old cream leather.',
    before: 'https://picsum.photos/seed/ia-before/800/600?grayscale',
    after: 'https://picsum.photos/seed/ia-after/800/600'
  },
  { 
    id: 2, 
    category: 'Exterior', 
    title: 'Black Paint Correction', 
    desc: '3-stage buffing to remove heavy swirl marks and oxidation.',
    before: 'https://picsum.photos/seed/eb-before/800/600?grayscale',
    after: 'https://picsum.photos/seed/eb-after/800/600'
  },
  { 
    id: 3, 
    category: 'Technical', 
    title: 'Engine Bay Detail', 
    desc: 'Removal of 5 years of grease and grime. Plastics restored.',
    before: 'https://picsum.photos/seed/eg-before/800/600?grayscale',
    after: 'https://picsum.photos/seed/eg-after/800/600'
  },
  { 
    id: 4, 
    category: 'Interior', 
    title: 'Mold & Odor Removal', 
    desc: 'Steam sanitation after flood damage to carpets.',
    before: 'https://picsum.photos/seed/im-before/800/600?grayscale',
    after: 'https://picsum.photos/seed/im-after/800/600'
  }
];

const categories = ['All', 'Interior', 'Exterior', 'Technical'];

export default function BeforeAfter() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredGallery = activeCategory === 'All' 
    ? gallery 
    : gallery.filter(item => item.category === activeCategory);

  return (
    <div className="pt-32 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-24">
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-brand font-bold uppercase tracking-[0.3em] text-[10px] mb-4"
          >
            The proof is in the shine
          </motion.p>
          <h1 className="font-display text-5xl md:text-8xl uppercase tracking-tighter mb-8 italic">Showcase</h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto font-medium">
            No filter. No tricks. Just high-end detailing science. Explore our transformation library below.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-4 mb-20">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={cn(
                "px-8 py-2.5 rounded-full text-xs font-bold uppercase tracking-widest transition-all border",
                activeCategory === cat 
                  ? "bg-brand text-black border-brand neon-glow" 
                  : "bg-surface text-gray-400 border-border hover:border-gray-600"
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20">
          {filteredGallery.map((item) => (
            <motion.div 
              key={item.id}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="space-y-8 group"
            >
              <BeforeAfterSlider 
                before={item.before} 
                after={item.after} 
              />
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                   <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand px-3 py-1 bg-brand/10 rounded-full">
                     {item.category}
                   </span>
                   <h3 className="font-display text-2xl uppercase text-white">{item.title}</h3>
                </div>
                <p className="text-gray-400 text-sm font-medium leading-relaxed max-w-md">
                  {item.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* UGC / Social Proof Teaser */}
        <div className="mt-40 bg-surface rounded-[4rem] p-12 md:p-20 border border-border overflow-hidden relative">
           <div className="absolute top-0 right-0 w-80 h-80 bg-brand/5 blur-[100px] rounded-full" />
           <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
              <div>
                <h2 className="font-display text-4xl md:text-6xl text-white uppercase tracking-tighter mb-8 leading-none">
                  Seen on <br /> <span className="text-brand">Instagram</span>
                </h2>
                <p className="text-gray-400 text-lg mb-12 font-medium">
                  Follow us for daily transformation clips, customer reactions, and behind-the-scenes looks at Kingston's rarest cars getting the Higgins treatment.
                </p>
                <Link to="/contact">
                  <Button variant="outline" size="xl">Follow @MrHigginsDetails</Button>
                </Link>
              </div>
              <div className="grid grid-cols-2 gap-4 h-[400px]">
                 <div className="space-y-4 animate-scroll-vertical">
                    {[1, 2, 3].map(i => (
                      <div key={i} className="aspect-[3/4] rounded-2xl overflow-hidden grayscale hover:grayscale-0 transition-all border border-border">
                        <img src={`https://picsum.photos/seed/ig-${i}/400/533`} alt="Social clip" className="w-full h-full object-cover" />
                      </div>
                    ))}
                 </div>
                 <div className="space-y-4 -mt-20 animate-scroll-vertical-reverse">
                    {[4, 5, 2].map(i => (
                      <div key={i} className="aspect-[3/4] rounded-2xl overflow-hidden grayscale hover:grayscale-0 transition-all border border-border">
                        <img src={`https://picsum.photos/seed/ig-${i}/400/533`} alt="Social clip" className="w-full h-full object-cover" />
                      </div>
                    ))}
                 </div>
              </div>
           </div>
        </div>

        <div className="mt-40 text-center">
           <h3 className="font-display text-4xl uppercase mb-8 italic">Ready for your own restoration?</h3>
           <Link to="/book">
             <Button size="xl">Start My Transformation</Button>
           </Link>
        </div>
      </div>
    </div>
  );
}
