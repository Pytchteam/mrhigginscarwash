import { Link } from 'react-router-dom';
import { Car, Instagram, Facebook, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-bg border-t border-border py-10">
      <div className="max-w-7xl mx-auto px-10 flex flex-col md:flex-row items-center gap-10">
        <div className="flex items-center gap-3">
          <div className="status-dot"></div>
          <div className="text-[11px] font-bold uppercase tracking-widest text-white">Active Dispatch: Kingston</div>
        </div>
        <div className="text-[11px] font-bold uppercase tracking-widest text-gray-500">
          Next Available: Today, 2:30 PM
        </div>
        
        <div className="md:ml-auto flex gap-10 items-center">
          <span className="text-[11px] uppercase tracking-widest text-gray-500">Interested in joining?</span>
          <Link to="/join-team" className="text-[11px] font-black uppercase tracking-widest border-b border-white hover:text-brand hover:border-brand transition-colors text-white">
            Careers
          </Link>
        </div>
      </div>
    </footer>
  );
}
