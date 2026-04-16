import React from 'react';
import { motion } from 'motion/react';
import { Check, Star, Zap,Shield, Clock } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Link } from 'react-router-dom';

const plans = [
  {
    name: "Standard Maintenance",
    price: "15,000",
    description: "Perfect for daily drivers that need consistent care.",
    features: [
      "2 Premium Mobile Washes / Month",
      "Interior Upkeep (Vacuum & Dust)",
      "Wheel & Rim Protection",
      "10% Discount on Add-ons",
      "Standard Dispatch Priority"
    ]
  },
  {
    name: "Executive Plan",
    price: "28,000",
    description: "The ultimate care for high-value assets and luxury vehicles.",
    featured: true,
    features: [
      "4 Premium Mobile Washes / Month",
      "Full Interior Deep Clean (Monthly)",
      "Engine Bay Detail (Quarterly)",
      "20% Discount on Buffing/Polishing",
      "Guaranteed 24hr Dispatch",
      "Ceramic Booster Application"
    ]
  }
];

export default function Plans() {
  return (
    <div className="pt-32 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-brand font-bold uppercase tracking-[0.3em] text-[10px] mb-4"
          >
            Recurring Excellence
          </motion.p>
          <h1 className="font-display text-5xl md:text-8xl uppercase tracking-tighter mb-6">Maintenance <span className="text-brand">Plans</span></h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto font-medium">
            Join the inner circle. Our maintenance plans ensure your car never sees a layer of dust, with automated scheduling and elite benefits.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
           {plans.map((plan, i) => (
             <motion.div
               key={i}
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               className={`p-10 md:p-14 rounded-[3.5rem] border transition-all relative ${
                 plan.featured ? 'bg-surface border-brand neon-glow' : 'bg-surface/50 border-border'
               }`}
             >
               {plan.featured && (
                 <div className="absolute top-8 right-8 bg-brand text-black px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest flex items-center gap-2">
                   <Zap size={12} fill="currentColor" />
                   Most Popular
                 </div>
               )}

               <div className="mb-10">
                 <h3 className="font-display text-3xl uppercase text-white mb-2">{plan.name}</h3>
                 <p className="text-gray-400 text-sm font-medium">{plan.description}</p>
               </div>

               <div className="mb-12 flex items-baseline gap-1">
                 <span className="text-gray-400 text-sm">$</span>
                 <span className="text-6xl font-display text-white">{plan.price}</span>
                 <div className="flex flex-col ml-2">
                    <span className="text-brand font-bold text-xs uppercase tracking-widest leading-none">JMD</span>
                    <span className="text-gray-500 text-[10px] uppercase font-bold tracking-widest leading-none mt-1">/ Monthly</span>
                 </div>
               </div>

               <div className="space-y-6 mb-16">
                  {plan.features.map((feature, j) => (
                    <div key={j} className="flex items-center gap-4 group">
                      <div className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 border ${
                        plan.featured ? 'bg-brand/20 border-brand/40 text-brand' : 'bg-border border-border text-gray-500'
                      }`}>
                        <Check size={14} strokeWidth={3} />
                      </div>
                      <span className="text-sm font-medium text-gray-300">{feature}</span>
                    </div>
                  ))}
               </div>

               <Link to="/contact">
                 <Button variant={plan.featured ? 'primary' : 'outline'} size="xl" className="w-full">
                   Join Plan
                 </Button>
               </Link>
             </motion.div>
           ))}
        </div>

        {/* Benefits Grid */}
        <div className="mt-40 grid grid-cols-1 md:grid-cols-3 gap-12 border-t border-border pt-32">
           {[
             { icon: Clock, title: "Priority Dispatch", desc: "Plan members skip the queue. Available within 24 hours of request." },
             { icon: Shield, title: "Fixed Price Guarantee", desc: "Lock in your rate for 12 months, protected from market price increases." },
             { icon: Star, title: "Elite Products", desc: "Members get exclusive access to our premium boutique ceramic boosters." },
           ].map((item, i) => (
             <div key={i} className="text-center md:text-left space-y-4">
                <div className="w-12 h-12 bg-surface border border-border rounded-2xl flex items-center justify-center mb-6 mx-auto md:mx-0">
                  <item.icon className="text-brand" />
                </div>
                <h4 className="text-white font-bold uppercase tracking-tight">{item.title}</h4>
                <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
             </div>
           ))}
        </div>
      </div>
    </div>
  );
}
