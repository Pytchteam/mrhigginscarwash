import React from 'react';
import { Phone, Mail, MapPin, Instagram, Facebook, MessageCircle } from 'lucide-react';
import { Button } from '../components/ui/Button';

export default function Contact() {
  return (
    <div className="pt-32 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          <div>
            <h1 className="font-display text-5xl md:text-8xl uppercase tracking-tighter mb-8 leading-[0.9]">
              Let's <br /> <span className="text-brand">Talk Shine.</span>
            </h1>
            <p className="text-gray-400 text-lg mb-12 font-medium">
              Have a special request or a fleet of vehicles? Our dispatch team is ready to assist you in Kingston and St. Catherine.
            </p>

            <div className="space-y-8">
              <a href="tel:8764723344" className="flex items-center gap-6 group">
                <div className="w-14 h-14 bg-surface rounded-2xl flex items-center justify-center border border-border group-hover:border-brand transition-colors">
                  <Phone size={24} className="text-brand" />
                </div>
                <div>
                  <p className="text-[10px] text-gray-500 uppercase font-bold tracking-widest mb-1">Call Us</p>
                  <p className="text-xl font-bold">(876) 472-3344</p>
                </div>
              </a>

              <a href="https://wa.me/18764723344" className="flex items-center gap-6 group">
                <div className="w-14 h-14 bg-[#25D366]/10 rounded-2xl flex items-center justify-center border border-[#25D366]/20 group-hover:border-[#25D366] transition-colors">
                  <MessageCircle size={24} className="text-[#25D366]" />
                </div>
                <div>
                  <p className="text-[10px] text-gray-500 uppercase font-bold tracking-widest mb-1">WhatsApp</p>
                  <p className="text-xl font-bold">Fast Dispatch Chat</p>
                </div>
              </a>

              <div className="flex items-center gap-6 group">
                <div className="w-14 h-14 bg-surface rounded-2xl flex items-center justify-center border border-border">
                  <Mail size={24} className="text-brand" />
                </div>
                <div>
                  <p className="text-[10px] text-gray-500 uppercase font-bold tracking-widest mb-1">Email</p>
                  <p className="text-xl font-bold">bookings@mrhiggins.com</p>
                </div>
              </div>
            </div>
          </div>

          <div className="glass-morphism p-12 rounded-[3rem]">
            <h3 className="font-display text-2xl uppercase mb-8">Quick Support</h3>
            <div className="space-y-6">
              <div className="p-6 bg-bg/50 border border-border rounded-2xl">
                <h4 className="text-white font-bold text-sm uppercase mb-2 tracking-tight">Booking Support</h4>
                <p className="text-gray-400 text-xs leading-relaxed">Most bookings are confirmed within 60 minutes. If you have a last-minute urgency, please use the WhatsApp button.</p>
              </div>
              <div className="p-6 bg-bg/50 border border-border rounded-2xl">
                <h4 className="text-white font-bold text-sm uppercase mb-2 tracking-tight">Business & Fleet</h4>
                <p className="text-gray-400 text-xs leading-relaxed">For office lot detailing or company fleet maintenance, please reach out via email for structured corporate rates.</p>
              </div>
              <div className="pt-4 flex gap-4">
                 <a href="#" className="flex-1 p-4 bg-surface rounded-xl flex items-center justify-center gap-2 hover:bg-brand hover:text-black transition-all font-bold text-[10px] uppercase tracking-widest">
                   <Instagram size={16} /> Instagram
                 </a>
                 <a href="#" className="flex-1 p-4 bg-surface rounded-xl flex items-center justify-center gap-2 hover:bg-brand hover:text-black transition-all font-bold text-[10px] uppercase tracking-widest">
                   <Facebook size={16} /> Facebook
                 </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
