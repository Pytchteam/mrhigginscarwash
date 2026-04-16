import React from 'react';
import { motion } from 'motion/react';
import { MapPin, Navigation, Map as MapIcon, CheckCircle2 } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Link } from 'react-router-dom';

const areas = [
  { region: "Kingston", locations: ["New Kingston", "Liguanea", "Half-Way-Tree", "Cherry Gardens", "Norbrook", "Barbican"] },
  { region: "St. Catherine", locations: ["Portmore", "Spanish Town", "Greendale", "Greater Portmore", "Ensom City"] },
  { region: "Corporate Area", locations: ["St. Andrew Northern", "Mona", "Hope Pastures"] }
];

export default function Coverage() {
  return (
    <div className="pt-32 pb-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center mb-32">
          <div>
            <motion.p 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-brand font-bold uppercase tracking-[0.3em] text-[10px] mb-4"
            >
              Service Boundaries
            </motion.p>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="font-display text-5xl md:text-8xl uppercase tracking-tighter leading-[0.9] mb-8"
            >
              We Bring the <br /> <span className="text-gradient">Shine to You.</span>
            </motion.h1>
            <p className="text-gray-400 text-lg leading-relaxed font-medium mb-12">
              Mr. Higgins operates a fleet of mobile units optimized for distance. We service all major residential and commercial areas in the Kingston Metropolitan Area.
            </p>
            
            <div className="space-y-6 mb-12">
               <div className="flex items-start gap-4 p-6 glass-morphism rounded-2xl">
                 <div className="w-10 h-10 bg-brand/10 rounded-xl flex items-center justify-center shrink-0">
                    <Navigation className="text-brand" size={20} />
                 </div>
                 <div>
                   <h4 className="text-white font-bold uppercase tracking-tight mb-1">Standard Zones</h4>
                   <p className="text-gray-400 text-sm">Regular dispatch pricing for Kingston & St. Catherine.</p>
                 </div>
               </div>
               <div className="flex items-start gap-4 p-6 border border-border rounded-2xl">
                 <div className="w-10 h-10 bg-gray-800 rounded-xl flex items-center justify-center shrink-0">
                    <MapIcon className="text-gray-500" size={20} />
                 </div>
                 <div>
                   <h4 className="text-white font-bold uppercase tracking-tight mb-1">Extended Zones</h4>
                   <p className="text-gray-400 text-sm">Contact us for custom dispatch quotes outside primary zones.</p>
                 </div>
               </div>
            </div>

            <Link to="/book">
              <Button size="xl" className="w-full md:w-auto">Check Availability</Button>
            </Link>
          </div>

          <div className="relative">
             <div className="aspect-square rounded-[3rem] overflow-hidden border border-border neon-glow relative z-10 bg-surface">
                {/* Simplified Map Visualization */}
                <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/map/1200/1200')] opacity-30 grayscale saturate-0" />
                <div className="absolute inset-0 flex items-center justify-center">
                   <div className="relative">
                      <motion.div 
                        animate={{ scale: [1, 1.2, 1] }} 
                        transition={{ duration: 2, repeat: Infinity }}
                        className="w-32 h-32 bg-brand/20 rounded-full blur-2xl" 
                      />
                      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-brand rounded-full neon-glow" />
                   </div>
                </div>
                {/* Float Labels */}
                <div className="absolute top-1/4 left-1/4 glass-morphism px-4 py-2 rounded-xl text-[10px] font-bold uppercase tracking-widest">Kingston</div>
                <div className="absolute bottom-1/3 right-1/4 glass-morphism px-4 py-2 rounded-xl text-[10px] font-bold uppercase tracking-widest">Portmore</div>
                <div className="absolute top-1/2 right-1/3 glass-morphism px-4 py-2 rounded-xl text-[10px] font-bold uppercase tracking-widest">Spanish Town</div>
             </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {areas.map((area, i) => (
            <div key={i} className="space-y-6">
              <h3 className="font-display text-2xl uppercase tracking-tight text-white flex items-center gap-3">
                <MapPin className="text-brand" size={20} />
                {area.region}
              </h3>
              <ul className="space-y-3">
                {area.locations.map((loc, j) => (
                  <li key={j} className="flex items-center gap-3 text-gray-400 font-medium group">
                    <CheckCircle2 size={14} className="text-brand/40 group-hover:text-brand transition-colors" />
                    {loc}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-32 p-12 glass-morphism rounded-[3rem] text-center border-brand/10">
           <h3 className="font-display text-3xl uppercase mb-4">Don't see your area?</h3>
           <p className="text-gray-400 mb-8 font-medium">We often travel further for multi-car details or full-day restorations. WhatsApp us for a custom quote.</p>
           <a href="https://wa.me/18764723344" target="_blank" rel="noreferrer">
             <Button variant="outline">WhatsApp dispatcher</Button>
           </a>
        </div>
      </div>
    </div>
  );
}
