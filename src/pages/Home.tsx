import React from 'react';
import { motion, Variants } from 'motion/react';
import { Link } from 'react-router-dom';
import { Car, Shield, Timer, MapPin, Star, ArrowRight, MessageCircle, CheckCircle2, Zap, Droplets, Award, Search, ChevronDown } from 'lucide-react';
import { Button } from '../components/ui/Button';
import BeforeAfterSlider from '../components/ui/BeforeAfterSlider';
import { cn } from '../lib/utils';
import { ServiceCustomizer } from '../components/Service/ServiceCustomizer';
import { GalleryGrid } from '../components/Gallery/GalleryGrid';

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.8, ease: "easeOut" }
  }
};

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.3
    }
  }
};

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* 1. Artistic Flair Main View */}
      <main className="min-h-screen grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] border-b border-border pt-20">
        {/* Left Section: Hero */}
        <motion.section 
          initial="hidden"
          animate="visible"
          variants={fadeInUp}
          className="p-10 lg:p-20 flex flex-col justify-center lg:border-r border-border relative overflow-hidden"
        >
          <div className="absolute top-1/4 -left-1/4 w-[500px] h-[500px] bg-brand/5 blur-[120px] rounded-full" />
          
          <div className="relative z-10">
            <div className="flex gap-2 mb-10">
              <span className="badge">Premium Mobile Care</span>
              <span className="badge font-black">Kingston & St. Catherine</span>
            </div>
            
            <h1 className="text-7xl md:text-[110px] uppercase font-black tracking-[-0.04em] mb-8 leading-[0.85]">
              From <br />
              Dust to <br />
              <span className="text-brand">Diamond.</span>
            </h1>
            
            <p className="text-gray-500 text-lg md:text-xl max-w-sm mb-12 font-medium leading-relaxed">
              We don't wash cars. We restore them. High-end mobile detailing brought to your home or office.
            </p>

            <div className="flex gap-10">
              <div className="border-l-2 border-brand pl-6">
                <div className="text-3xl font-black italic tracking-tighter">4.9/5</div>
                <div className="text-[10px] text-gray-500 uppercase tracking-widest font-black">Client Satisfaction</div>
              </div>
              <div className="border-l-2 border-border pl-6">
                <div className="text-3xl font-black italic tracking-tighter">1.2k+</div>
                <div className="text-[10px] text-gray-500 uppercase tracking-widest font-black">Vehicles Restored</div>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Right Section: Booking Widget */}
        <motion.section 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="bg-white/2 p-10 lg:p-20 flex flex-col justify-center blueprint-bg"
        >
          <div className="max-w-md w-full mx-auto space-y-10">
            <div>
              <p className="text-brand text-[11px] uppercase tracking-[0.3em] font-black mb-4">60-Second Booking</p>
              <h2 className="text-5xl uppercase font-black text-fg italic tracking-tighter">Start Your <br /> Request.</h2>
            </div>

            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] uppercase font-bold text-gray-500 tracking-widest">Where is your car?</label>
                <input 
                  placeholder="Enter Location (e.g. Barbican, Kingston)" 
                  className="w-full bg-surface border border-border rounded-[4px] px-5 py-4 text-sm focus:border-brand outline-none transition-colors"
                />
              </div>

              <div className="space-y-4">
                <label className="text-[10px] uppercase font-bold text-gray-500 tracking-widest">Select Experience</label>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { name: 'Full Reset', price: '$15k' },
                    { name: 'Interior', price: '$8k' },
                    { name: 'Machine Polish', price: '$20k' },
                    { name: 'Showroom', price: '$35k' }
                  ].map((pkg, i) => (
                    <motion.div 
                      key={i}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className={cn(
                        "p-4 border rounded-[4px] cursor-pointer transition-all",
                        i === 0 ? "border-brand bg-brand/5" : "border-border hover:border-gray-600 bg-surface"
                      )}
                    >
                      <p className="text-xs font-black uppercase">{pkg.name}</p>
                      <p className="text-[10px] text-gray-500 uppercase font-black mt-1 tracking-widest">{pkg.price} JMD</p>
                    </motion.div>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] uppercase font-bold text-gray-500 tracking-widest">Preferred Timing</label>
                <input 
                  placeholder="Select Slot" 
                  className="w-full bg-surface border border-border rounded-[4px] px-5 py-4 text-sm focus:border-brand outline-none transition-colors"
                />
              </div>

              <Link to="/book" className="block">
                <Button size="xl" className="w-full uppercase tracking-widest font-black">Confirm Appointment</Button>
              </Link>
            </div>
          </div>
        </motion.section>
      </main>

      {/* 2. The Technical Approach (Process) */}
      <motion.section 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={staggerContainer}
        className="py-20 md:py-32 border-b border-border px-6 md:px-10"
      >
        <div className="max-w-7xl mx-auto">
          <p className="text-brand text-[11px] uppercase tracking-[0.3em] font-black mb-8">The Higgins Standard</p>
          <h2 className="text-5xl md:text-8xl uppercase font-black tracking-[-0.04em] mb-20 italic leading-[0.9]">The Methodology.</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              { 
                step: "01", 
                title: "Decontamination", 
                icon: Droplets,
                desc: "Chemical removal of iron particles and industrial fallout that standard washing ignores."
              },
              { 
                step: "02", 
                title: "Correction", 
                icon: Zap,
                desc: "3-stage machine restoration to level the clear coat and remove 95% of swirl marks."
              },
              { 
                step: "03", 
                title: "Preservation", 
                icon: Shield,
                desc: "Application of high-end ceramic sealants for water beading and UV protection."
              }
            ].map((item, i) => (
              <motion.div 
                key={i} 
                variants={fadeInUp}
                className="p-10 border border-border rounded-[4px] group hover:border-brand transition-colors relative overflow-hidden bg-white/2"
              >
                <div className="text-brand font-black text-6xl opacity-10 absolute top-4 right-4 italic tracking-tighter">{item.step}</div>
                <item.icon className="text-brand mb-8 w-10 h-10" />
                <h3 className="text-2xl font-black uppercase mb-4 leading-none">{item.title}</h3>
                <p className="text-gray-500 text-sm font-medium leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* 3. Build Your Reset (Customizer) */}
      <section className="py-20 md:py-32 border-b border-border px-6 md:px-10 blueprint-bg">
        <div className="max-w-7xl mx-auto">
          <ServiceCustomizer />
        </div>
      </section>

      {/* 4. Transformation Gallery */}
      <section className="py-20 md:py-32 border-b border-border px-6 md:px-10">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center mb-20">
            <div>
              <p className="text-brand text-[11px] uppercase tracking-[0.3em] font-black mb-8">Visible Results</p>
              <h2 className="text-5xl md:text-8xl uppercase font-black tracking-[-0.04em] mb-8 italic leading-[0.9]">Transformation.</h2>
              <p className="text-gray-500 text-lg mb-10 font-medium leading-relaxed max-w-md">
                Witness the Mr. Higgins magic. Use the interactive comparison or browse our full technical logs below.
              </p>
              <Link to="/before-after">
                <Button variant="outline" className="px-10">View Full Archive</Button>
              </Link>
            </div>
            <div className="p-2 border border-border rounded-[4px] bg-bg relative">
              <div className="absolute top-4 right-4 z-10">
                <span className="badge bg-brand text-black border-brand">Live Compare</span>
              </div>
              <BeforeAfterSlider 
                before="https://picsum.photos/seed/before1/800/600?grayscale"
                after="https://picsum.photos/seed/after1/800/600"
              />
            </div>
          </div>

          <GalleryGrid />
        </div>
      </section>

      {/* 5. Client Log (Testimonials) */}
      <section className="py-20 md:py-32 border-b border-border px-6 md:px-10 bg-white/2">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-20">
             <div className="lg:col-span-1">
               <p className="text-brand text-[11px] uppercase tracking-[0.3em] font-black mb-8">Service Logs</p>
               <h2 className="text-5xl md:text-8xl uppercase font-black tracking-[-0.04em] italic mb-10 leading-[0.9]">
                 Satisfied <br /> <span className="text-brand">Clients.</span>
               </h2>
               <div className="flex items-center gap-4 text-brand mt-10">
                 {[1, 2, 3, 4, 5].map(i => <Star key={i} fill="currentColor" size={20} />)}
               </div>
               <p className="text-gray-500 text-[10px] mt-4 font-black uppercase tracking-[0.2em]">Verified Score: 4.98/5.00</p>
             </div>
             <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-8">
               {[
                 { user: "Ricardo M.", car: "SUV", msg: "They saved my interior after a flood. Best mobile service in Kingston bar none." },
                 { user: "Sarah L.", car: "Sedan", msg: "The machine buffing removed years of sun damage. My car looks like it's fresh off the lot." }
               ].map((review, i) => (
                 <motion.div 
                   key={i} 
                   whileHover={{ y: -5 }}
                   className="p-8 border border-border rounded-[4px] bg-bg"
                 >
                    <p className="text-gray-400 font-medium italic mb-8 leading-relaxed">"{review.msg}"</p>
                    <div className="flex justify-between items-center">
                      <span className="font-black uppercase text-sm tracking-widest">{review.user}</span>
                      <span className="badge">{review.car}</span>
                    </div>
                 </motion.div>
               ))}
             </div>
          </div>
        </div>
      </section>

      {/* 6. Intelligence (FAQ) */}
      <section className="py-20 md:py-32 border-b border-border px-6 md:px-10">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12 md:mb-20">
            <p className="text-brand text-[11px] uppercase tracking-[0.3em] font-black mb-4">Intelligence</p>
            <h2 className="text-5xl md:text-7xl uppercase font-black tracking-[-0.04em] italic leading-[0.9]">Knowledge Base.</h2>
          </div>
          
          <div className="space-y-4">
             {[
               { q: "Do you need my water?", a: "No. Our mobile units carry 200L of filtered water and silent on-board generators." },
               { q: "How long does it take?", a: "Most restorations take 3-5 hours depending on contamination level." },
               { q: "Rain policy?", a: "We work under custom-fitted industrial tents. Rain won't stop the shine." }
             ].map((item, i) => (
               <div key={i} className="border border-border rounded-[4px] overflow-hidden bg-white/2">
                 <button className="w-full flex items-center justify-between p-6 hover:bg-brand/5 transition-colors group text-left">
                    <span className="font-black uppercase text-sm tracking-tight">{item.q}</span>
                    <ChevronDown className="text-gray-600 group-hover:text-brand transition-colors shrink-0" />
                 </button>
                 <div className="px-6 pb-6 text-gray-500 text-sm font-medium leading-relaxed">
                   {item.a}
                 </div>
               </div>
             ))}
          </div>
        </div>
      </section>

      {/* 7. Career Teaser */}
      <section className="p-20 text-center border-b border-border blueprint-bg">
         <h2 className="text-4xl md:text-[120px] uppercase font-black mb-10 tracking-tighter italic leading-none">Build a <br /> craft.</h2>
         <Link to="/join-team">
           <Button size="xl" variant="outline" className="text-[12px] px-12 uppercase tracking-widest font-black">Join the Elite Fleet</Button>
         </Link>
      </section>

      {/* Floating WhatsApp Action */}
      <a 
        href="https://wa.me/18764723344" 
        target="_blank" 
        rel="noreferrer"
        className="fixed bottom-10 right-10 z-50 bg-[#25D366] text-white w-16 h-16 rounded-full flex items-center justify-center shadow-2xl hover:scale-110 active:scale-95 transition-all text-2xl"
      >
        💬
      </a>
    </div>
  );
}
