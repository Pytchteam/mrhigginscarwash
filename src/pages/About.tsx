import React from 'react';
import { motion } from 'motion/react';
import { Car, MapPin, Clock, Calendar, Shield, Award, Users } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Link } from 'react-router-dom';

export default function About() {
  return (
    <div className="pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="max-w-3xl mb-24">
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-brand font-bold uppercase tracking-[0.3em] text-[10px] mb-4"
          >
            Our Mission
          </motion.p>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-display text-5xl md:text-8xl uppercase tracking-tighter leading-[0.9] mb-8"
          >
            We don't wash cars. <br />
            <span className="text-gradient">We restore them.</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-gray-400 text-xl leading-relaxed font-medium"
          >
            Mr. Higgins Auto Detailing was founded on a simple principle: Convenience should never come at the cost of quality. 
            We've revolutionized mobile detailing in Jamaica by combining high-end equipment with meticulous craft.
          </motion.p>
        </div>

        {/* Story Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 mb-32 items-center">
           <div className="relative">
              <div className="aspect-[4/5] rounded-[3rem] overflow-hidden border border-border neon-glow relative z-10">
                <img 
                  src="https://picsum.photos/seed/about-story/800/1000" 
                  alt="Mr. Higgins at work" 
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700" 
                />
              </div>
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-brand/20 blur-[60px] rounded-full z-0" />
           </div>
           <div className="space-y-8">
              <h2 className="font-display text-4xl uppercase tracking-tight">The Higgins <span className="text-brand">Precision</span></h2>
              <div className="space-y-6 text-gray-400 leading-relaxed font-medium">
                <p>
                  Started from a single mobile unit in Spanish Town, Mr. Higgins has grown into the premier detailing name for busy professionals across Kingston and St. Catherine. 
                </p>
                <p>
                  We understood early on that people value their time as much as their vehicles. That's why we built a dispatch system that brings elite auto-spa services directly to your driveway, underground parking, or office lot.
                </p>
                <p>
                  Every technician on our team undergoes rigorous training—not just in cleaning, but in chemical safety, paint physics, and leather restoration.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-8 pt-8">
                <div>
                  <p className="text-3xl font-display text-white italic">1.2K+</p>
                  <p className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">Vehicles Restored</p>
                </div>
                <div>
                  <p className="text-3xl font-display text-white italic">500+</p>
                  <p className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">Happy Clients</p>
                </div>
              </div>
           </div>
        </div>

        {/* Location / Google Maps Integration */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-32">
          <div className="glass-morphism p-12 rounded-[3.5rem] flex flex-col justify-between">
            <div>
              <h3 className="font-display text-3xl uppercase mb-6">Our <span className="text-brand">HQ</span></h3>
              <p className="text-gray-400 font-medium leading-relaxed mb-8">
                While we are 100% mobile, our logistics center is based in Spanish Town, enabling us to dispatch units rapidly across the Metropolitan area.
              </p>
              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-4 text-gray-100 font-bold uppercase tracking-tight text-sm">
                   <MapPin className="text-brand" size={20} />
                   <span>Spanish Town, St. Catherine, Jamaica</span>
                </div>
                <div className="flex items-center gap-4 text-gray-100 font-bold uppercase tracking-tight text-sm">
                   <Clock className="text-brand" size={20} />
                   <span>Mon - Sat: 8:00 AM - 6:00 PM</span>
                </div>
              </div>
            </div>
            <a 
              href="https://www.google.com/maps/place/Mr.Higgins+auto+detailing/@18.0193825,-76.9723344,17z" 
              target="_blank" 
              rel="noreferrer"
            >
              <Button variant="outline" className="w-full">View on Google Maps</Button>
            </a>
          </div>
          
          <div className="h-[500px] rounded-[3.5rem] overflow-hidden border border-border grayscale hover:grayscale-0 transition-all duration-500">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m13!1d14397.0!2d-76.9723344!3d18.0193825!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8edb13e4b145d541%3A0xa22a160136d84ca4!2sMr.Higgins%20auto%20detailing!5e0!3m2!1sen!2sjm!4v1713300000000!5m2!1sen!2sjm"
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={true} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>

        {/* CTA */}
        <div className="bg-brand p-12 md:p-20 rounded-[4rem] text-center">
           <h2 className="font-display text-4xl md:text-6xl text-black uppercase tracking-tighter mb-8 leading-none">
             Ready for your <br /> Factory reset?
           </h2>
           <Link to="/book">
             <Button className="bg-black text-brand border-none" size="xl">Get a Quote</Button>
           </Link>
        </div>
      </div>
    </div>
  );
}
