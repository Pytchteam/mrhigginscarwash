import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { motion, AnimatePresence } from 'motion/react';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { Button } from '../components/ui/Button';
import { Calendar, Clock, MapPin, User, Phone, Package, Car, CheckCircle2, AlertCircle } from 'lucide-react';
import { cn } from '../lib/utils';

const schema = z.object({
  fullName: z.string().min(3, 'Full name is required'),
  phone: z.string().min(7, 'A valid phone number is required'),
  location: z.string().min(5, 'Specific location is required'),
  vehicleType: z.string().min(1, 'Please select your vehicle type'),
  servicePackage: z.string().min(1, 'Please select a service package'),
  date: z.string().min(1, 'Please select a date'),
  notes: z.string().optional(),
});

type FormData = z.infer<typeof schema>;

const packages = [
  { id: 'full-detail', name: 'Full Detail', price: '8,500' },
  { id: 'full-buffing', name: 'Full Buffing', price: '15,000' },
  { id: 'interior-reset', name: 'Interior Reset', price: '6,000' },
  { id: 'other', name: 'Other/Custom Request', price: 'TBD' },
];

const vehicleTypes = [
  'Sedan / Hatchback',
  'SUV / Crossover',
  'Pickup Truck',
  'Luxury / Sports Car',
  'Full-size Van / Bus',
  'Bikes / Motorcycles'
];

export default function Book() {
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const { register, handleSubmit, watch, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      date: new Date().toISOString().split('T')[0]
    }
  });

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);
    setError(null);
    try {
      await addDoc(collection(db, 'bookings'), {
        ...data,
        status: 'pending',
        createdAt: serverTimestamp(),
        isInstant: false, // For now, request based
      });
      setIsSuccess(true);
    } catch (err: any) {
      console.error(err);
      setError('Something went wrong. Please try again or contact us on WhatsApp.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const selectedPackage = watch('servicePackage');

  if (isSuccess) {
    return (
      <div className="pt-32 pb-20 px-6 min-h-screen flex items-center justify-center">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md w-full glass-morphism p-12 rounded-[3rem] text-center"
        >
          <div className="w-20 h-20 bg-brand rounded-full flex items-center justify-center mx-auto mb-8 neon-glow">
            <CheckCircle2 size={40} className="text-black" />
          </div>
          <h1 className="font-display text-4xl uppercase mb-4">Request Sent!</h1>
          <p className="text-gray-400 mb-8 leading-relaxed">
            We've received your booking request for Mr. Higgins Detailing. A specialist will contact you on WhatsApp within 60 minutes to confirm your slot.
          </p>
          <Button onClick={() => window.location.href = '/'} className="w-full">Back to Home</Button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-20 px-6 min-h-screen bg-[radial-gradient(circle_at_top_right,rgba(187,255,0,0.05),transparent_40%)]">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="font-display text-5xl md:text-7xl uppercase tracking-tighter mb-6">Book Your <span className="text-brand">Shine</span></h1>
          <p className="text-gray-400">Complete the request below. We dispatch directly to your location.</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Left Column: Personal Info */}
            <div className="space-y-6">
              <div className="glass-morphism p-8 rounded-[2rem] space-y-6">
                <h3 className="text-white font-bold uppercase tracking-widest text-xs flex items-center gap-2 mb-2">
                  <User size={14} className="text-brand" />
                  Client Information
                </h3>
                
                <div className="space-y-2">
                  <label className="text-[10px] uppercase font-bold text-gray-500 tracking-widest">Full Name</label>
                  <input 
                    {...register('fullName')}
                    placeholder="Enter your name" 
                    className="w-full bg-bg border border-border rounded-xl px-4 py-3 focus:border-brand outline-none text-sm transition-colors"
                  />
                  {errors.fullName && <p className="text-red-500 text-[10px] uppercase font-bold">{errors.fullName.message}</p>}
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] uppercase font-bold text-gray-500 tracking-widest">WhatsApp Number</label>
                  <input 
                    {...register('phone')}
                    placeholder="(876) ..." 
                    className="w-full bg-bg border border-border rounded-xl px-4 py-3 focus:border-brand outline-none text-sm transition-colors"
                  />
                  {errors.phone && <p className="text-red-500 text-[10px] uppercase font-bold">{errors.phone.message}</p>}
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] uppercase font-bold text-gray-500 tracking-widest">Location address</label>
                  <div className="relative">
                    <MapPin size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
                    <input 
                      {...register('location')}
                      placeholder="Street, Landmark, City" 
                      className="w-full bg-bg border border-border rounded-xl pl-12 pr-4 py-3 focus:border-brand outline-none text-sm transition-colors"
                    />
                  </div>
                  {errors.location && <p className="text-red-500 text-[10px] uppercase font-bold">{errors.location.message}</p>}
                </div>
              </div>

              <div className="glass-morphism p-8 rounded-[2rem] space-y-6">
                <h3 className="text-white font-bold uppercase tracking-widest text-xs flex items-center gap-2 mb-2">
                  <Calendar size={14} className="text-brand" />
                  Preferred Timing
                </h3>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase font-bold text-gray-500 tracking-widest">Date</label>
                  <input 
                    type="date"
                    {...register('date')}
                    className="w-full bg-bg border border-border rounded-xl px-4 py-3 focus:border-brand outline-none text-sm transition-colors invert"
                  />
                  {errors.date && <p className="text-red-500 text-[10px] uppercase font-bold">{errors.date.message}</p>}
                </div>
              </div>
            </div>

            {/* Right Column: Service Info */}
            <div className="space-y-6">
              <div className="glass-morphism p-8 rounded-[2rem] space-y-6">
                <h3 className="text-white font-bold uppercase tracking-widest text-xs flex items-center gap-2 mb-6">
                  <Package size={14} className="text-brand" />
                  Service Selection
                </h3>

                <div className="space-y-2">
                  <label className="text-[10px] uppercase font-bold text-gray-500 tracking-widest">Select Package</label>
                  <div className="grid grid-cols-1 gap-3">
                    {packages.map((pkg) => (
                      <label 
                        key={pkg.id} 
                        className={cn(
                          "relative p-4 rounded-xl border cursor-pointer transition-all flex justify-between items-center group",
                          selectedPackage === pkg.id ? "bg-brand/10 border-brand" : "bg-bg/50 border-border hover:border-gray-600"
                        )}
                      >
                        <input 
                          type="radio" 
                          value={pkg.id} 
                          {...register('servicePackage')}
                          className="absolute opacity-0"
                        />
                        <span className="text-sm font-bold text-white uppercase tracking-tight">{pkg.name}</span>
                        <span className={cn(
                          "text-xs font-bold",
                          selectedPackage === pkg.id ? "text-brand" : "text-gray-500"
                        )}>
                          {pkg.price === 'TBD' ? 'TBD' : `$${pkg.price}+`}
                        </span>
                      </label>
                    ))}
                  </div>
                  {errors.servicePackage && <p className="text-red-500 text-[10px] uppercase font-bold">{errors.servicePackage.message}</p>}
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] uppercase font-bold text-gray-500 tracking-widest">Vehicle Type</label>
                  <select 
                    {...register('vehicleType')}
                    className="w-full bg-bg border border-border rounded-xl px-4 py-3 focus:border-brand outline-none text-sm transition-colors text-white appearance-none"
                  >
                    <option value="">Select Type</option>
                    {vehicleTypes.map(v => <option key={v} value={v}>{v}</option>)}
                  </select>
                  {errors.vehicleType && <p className="text-red-500 text-[10px] uppercase font-bold">{errors.vehicleType.message}</p>}
                </div>
              </div>

              <div className="glass-morphism p-8 rounded-[2rem] space-y-4">
                 <h3 className="text-white font-bold uppercase tracking-widest text-xs mb-2">Special Notes</h3>
                 <textarea 
                   {...register('notes')}
                   placeholder="e.g. Pet hair removal, specific stains, urgency..." 
                   rows={4}
                   className="w-full bg-bg border border-border rounded-xl px-4 py-3 focus:border-brand outline-none text-sm transition-colors resize-none"
                 />
              </div>
            </div>
          </div>

          <div className="flex flex-col items-center gap-6 pt-8">
            {error && (
              <div className="bg-red-500/10 border border-red-500/50 p-4 rounded-2xl flex items-center gap-3 text-red-500 text-sm max-w-md w-full">
                <AlertCircle size={20} />
                <p className="font-bold uppercase tracking-tight">{error}</p>
              </div>
            )}
            <Button size="xl" className="w-full md:w-[400px]" isLoading={isSubmitting}>
              Submit Booking Request
            </Button>
            <p className="text-[10px] text-gray-500 uppercase tracking-widest text-center max-w-sm">
              By submitting, you agree to our Terms of Service. No payment is required right now for request-based bookings.
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}
