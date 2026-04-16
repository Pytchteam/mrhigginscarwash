import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Check, Info, ArrowRight } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Tooltip } from '../components/ui/Tooltip';

const TECHNICAL_INFO: Record<string, string> = {
  "Clay Bar & Decontamination": "A mechanical and chemical process to remove bonded external contaminants like iron particles and tree sap that standard washing ignores.",
  "3-Step Paint Correction": "A multi-stage machine polishing process to remove deep swirls and scratches, restoring a flawless mirror finish.",
  "Exterior Snow Foam Wash": "High-density foam pre-wash that encapsulates and lifts dirt away from the surface before contact, preventing micro-scratches.",
  "Ozone Odor Removal": "Advanced O3 oxidation that permanently neutralizes bacteria and stubborn organic odors in the cabin.",
  "Paint Thickness Measurement": "Using ultrasonic sensors to ensure safe paint correction without compromising the vehicle's clear coat integrity.",
  "Hot Water Extraction": "Professional steam scrubbing and deep suction to lift embedded dirt and stains from upholstery fibers.",
  "Engine Bay Degreasing": "Precision steam cleaning and protection of engine components for a showroom-clean, factory-floor appearance."
};

const services = [
  {
    category: "Detailing",
    title: "Full Detail Package",
    description: "The complete transformation for your vehicle, inside and out.",
    price: "8,500",
    duration: "3-4 Hours",
    includes: [
      "Exterior Snow Foam Wash",
      "Clay Bar & Decontamination",
      "Liquid Wax Protection",
      "Interior Vacuum & Steam Clean",
      "Leather/Plastic Restoration",
      "Tire & Rim Detailing",
      "Engine Bay Degreasing"
    ]
  },
  {
    category: "Restoration",
    title: "Machine Buffing",
    description: "Remove oxidation and minor scratches to restore that mirror-like shine.",
    price: "15,000",
    duration: "5-7 Hours",
    includes: [
      "Full Decontamination Wash",
      "3-Step Paint Correction",
      "Swirl Mark Removal",
      "Paint Thickness Measurement",
      "Ceramic Sealant (6 Month)",
      "Chrome & Trim Polishing"
    ]
  },
  {
    category: "Interior",
    title: "Interior Deep Clean",
    description: "Eliminate odors, stains, and bacteria from your cabin.",
    price: "6,000",
    duration: "2-3 Hours",
    includes: [
      "Hot Water Extraction",
      "Stain & Spot Treatment",
      "Ozone Odor Removal",
      "AC Vent Sanitation",
      "Roof Liner Cleaning",
      "Dashboard UV Protection"
    ]
  }
];

export default function Services() {
  return (
    <div className="pt-32 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-24">
          <h1 className="font-display text-5xl md:text-8xl uppercase tracking-tighter mb-6">Our <span className="text-brand">Menu</span></h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto font-medium">
            Professional mobile detailing is an investment, not an expense. Select a package that fits your vehicle's needs.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:gap-20">
          {services.map((service, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="group"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start">
                <div className="lg:col-span-5 space-y-8">
                  <div className="space-y-4">
                    <p className="text-brand font-bold uppercase tracking-[0.2em] text-[10px]">{service.category}</p>
                    <h2 className="font-display text-4xl uppercase tracking-tight text-white">{service.title}</h2>
                    <p className="text-gray-400 font-medium leading-relaxed">{service.description}</p>
                  </div>
                  
                  <div className="flex items-center gap-12 pt-4 border-t border-border">
                    <div>
                      <p className="text-[10px] text-gray-500 uppercase tracking-widest font-bold mb-1">Duration</p>
                      <p className="text-white font-bold">{service.duration}</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-gray-500 uppercase tracking-widest font-bold mb-1">Investment</p>
                      <p className="text-white font-bold text-2xl">${service.price}<span className="text-xs text-gray-400 ml-1">+</span></p>
                    </div>
                  </div>

                  <Link to="/book" className="block pt-8 lg:pt-0">
                    <Button variant="primary" size="lg" className="w-full lg:w-auto">Book This Package</Button>
                  </Link>
                </div>

                <div className="lg:col-span-7 bg-surface/50 border border-border rounded-[3rem] p-8 md:p-12">
                   <h4 className="text-sm font-bold uppercase tracking-[0.2em] text-gray-400 mb-8 flex items-center gap-3">
                     <Check className="text-brand" size={16} />
                     What's Included
                   </h4>
                   <div className="grid grid-cols-1 md:grid-cols-2 gap-y-4 gap-x-12">
                     {service.includes.map((item, i) => (
                       <div key={i} className="flex items-start gap-3 group/item">
                         <div className="w-1.5 h-1.5 rounded-full bg-brand/40 mt-1.5 group-hover/item:bg-brand transition-colors" />
                         {TECHNICAL_INFO[item] ? (
                           <Tooltip content={TECHNICAL_INFO[item]}>
                             <span className="text-gray-300 text-sm font-medium border-b border-dashed border-gray-600 group-hover/item:border-brand/40 transition-colors cursor-help">
                               {item}
                             </span>
                           </Tooltip>
                         ) : (
                           <span className="text-gray-300 text-sm font-medium">{item}</span>
                         )}
                       </div>
                     ))}
                   </div>
                   
                   <div className="mt-12 bg-bg p-6 rounded-2xl flex items-center gap-4 border border-border/50">
                      <div className="w-10 h-10 bg-brand/10 rounded-full flex items-center justify-center shrink-0">
                        <Info className="text-brand" size={20} />
                      </div>
                      <p className="text-xs text-gray-500 font-medium leading-relaxed">
                        Prices may vary based on vehicle size and soilage level. A final quote will be provided before work begins.
                      </p>
                   </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>


        {/* Add-ons Section */}
        <div className="mt-40 border-t border-border pt-20">
          <div className="text-center mb-20">
            <h2 className="font-display text-4xl uppercase tracking-tighter mb-4">Service <span className="text-brand">Add-Ons</span></h2>
            <p className="text-gray-400 font-medium">Build a custom experience by adding these to any package.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { title: "Pet Hair Removal", price: "1,500" },
              { title: "Odor Bomb Treatment", price: "2,000" },
              { title: "Headlight Restoration", price: "3,000" },
              { title: "Engine Bay Detail", price: "2,500" },
              { title: "Trim Back-to-Black", price: "1,500" },
              { title: "Ceramic Glass Coating", price: "4,000" },
            ].map((addon, i) => (
              <div key={i} className="p-6 bg-surface border border-border rounded-2xl flex justify-between items-center group hover:border-brand/40 transition-all">
                <span className="text-sm font-bold text-gray-200 uppercase tracking-tight">{addon.title}</span>
                <span className="text-brand font-bold text-sm">+${addon.price}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
