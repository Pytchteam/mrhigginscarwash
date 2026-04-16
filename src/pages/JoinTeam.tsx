import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { motion } from 'motion/react';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { Button } from '../components/ui/Button';
import { Briefcase, User, Phone, MapPin, Mail, Award, CheckCircle2, AlertCircle } from 'lucide-react';
import { cn } from '../lib/utils';

const schema = z.object({
  fullName: z.string().min(3, 'Full name is required'),
  email: z.string().email('Valid email is required'),
  phone: z.string().min(7, 'Phone number is required'),
  location: z.string().min(3, 'Location is required'),
  role: z.string().min(1, 'Please select a role'),
  experienceYears: z.number().min(0),
  isFullTime: z.boolean(),
  hasLicense: z.boolean(),
  hasTransport: z.boolean(),
  statement: z.string().min(20, 'Please provide a bit more about why we should hire you'),
});

type FormData = z.infer<typeof schema>;

const roles = [
  'Mobile Detail Technician',
  'Buffing/Polish Specialist',
  'Interior Detailing Specialist',
  'Driver/Operations Assistant',
  'Support Staff'
];

export default function JoinTeam() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      isFullTime: true,
      experienceYears: 0,
      hasLicense: false,
      hasTransport: false
    }
  });

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);
    setError(null);
    try {
      await addDoc(collection(db, 'applications'), {
        ...data,
        status: 'new',
        createdAt: serverTimestamp(),
      });
      setIsSuccess(true);
    } catch (err: any) {
      console.error(err);
      setError('Something went wrong. Please try again later.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <div className="pt-32 pb-20 px-6 min-h-screen flex items-center justify-center">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md w-full glass-morphism p-12 rounded-[3rem] text-center"
        >
          <div className="w-20 h-20 bg-brand rounded-full flex items-center justify-center mx-auto mb-8 neon-glow">
            <Award size={40} className="text-black" />
          </div>
          <h1 className="font-display text-4xl uppercase mb-4">Application Received!</h1>
          <p className="text-gray-400 mb-8 leading-relaxed font-medium">
            Thank you for your interest in joining the Mr. Higgins Detailing crew. Our team will review your application and contact shortlisted candidates within 7-10 business days.
          </p>
          <Button onClick={() => window.location.href = '/'} className="w-full">Back to Home</Button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-20 px-6 min-h-screen">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
        {/* Left Column: Info */}
        <div className="space-y-12">
          <div className="space-y-6">
            <h1 className="font-display text-5xl md:text-7xl uppercase tracking-tighter leading-none">
              Join the <br /> <span className="text-brand">Elite Crew</span>
            </h1>
            <p className="text-gray-400 text-lg max-w-md font-medium leading-relaxed">
              We don't just wash cars. We restore pride. Join a team that values precision, professionalism, and hard work.
            </p>
          </div>

          <div className="space-y-8">
            {[
              { title: "Elite Equipment", desc: "Work with the best steamers, extractors, and polishers in the industry." },
              { title: "Skill Development", desc: "Learn advanced ceramic coating and paint correction techniques." },
              { title: "Growth Path", desc: "From Assistant to Senior Technician with performance-based bonuses." },
            ].map((benefit, i) => (
              <div key={i} className="flex gap-4">
                <div className="w-10 h-10 bg-brand/10 rounded-xl flex items-center justify-center shrink-0">
                  <span className="text-brand font-bold">0{i+1}</span>
                </div>
                <div>
                  <h4 className="text-white font-bold uppercase tracking-tight mb-1">{benefit.title}</h4>
                  <p className="text-gray-400 text-sm leading-relaxed">{benefit.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="glass-morphism p-8 rounded-3xl border-brand/20">
            <p className="text-sm font-bold uppercase tracking-widest text-brand mb-4">Current Openings</p>
            <ul className="flex flex-wrap gap-2">
              {roles.map(r => (
                <li key={r} className="px-3 py-1.5 bg-surface border border-border rounded-lg text-[10px] font-bold uppercase tracking-widest text-gray-300">
                  {r}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right Column: Form */}
        <div className="glass-morphism p-8 md:p-12 rounded-[3rem]">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
            <div className="space-y-6">
              <h3 className="text-white font-bold uppercase tracking-widest text-sm flex items-center gap-2 mb-6">
                <Briefcase size={16} className="text-brand" />
                Application Form
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase font-bold text-gray-500 tracking-widest">Full Name</label>
                  <input {...register('fullName')} className="w-full bg-bg border border-border rounded-xl px-4 py-3 focus:border-brand outline-none text-sm transition-colors" placeholder="e.g. John Brown" />
                  {errors.fullName && <p className="text-red-500 text-[10px] uppercase font-bold">{errors.fullName.message}</p>}
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase font-bold text-gray-500 tracking-widest">Phone</label>
                  <input {...register('phone')} className="w-full bg-bg border border-border rounded-xl px-4 py-3 focus:border-brand outline-none text-sm transition-colors" placeholder="(876) ..." />
                  {errors.phone && <p className="text-red-500 text-[10px] uppercase font-bold">{errors.phone.message}</p>}
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] uppercase font-bold text-gray-500 tracking-widest">Email Address</label>
                <input {...register('email')} className="w-full bg-bg border border-border rounded-xl px-4 py-3 focus:border-brand outline-none text-sm transition-colors" placeholder="john@example.com" />
                {errors.email && <p className="text-red-500 text-[10px] uppercase font-bold">{errors.email.message}</p>}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase font-bold text-gray-500 tracking-widest">Applying For</label>
                  <select {...register('role')} className="w-full bg-bg border border-border rounded-xl px-4 py-3 focus:border-brand outline-none text-sm transition-colors text-white appearance-none">
                    <option value="">Select Role</option>
                    {roles.map(r => <option key={r} value={r}>{r}</option>)}
                  </select>
                  {errors.role && <p className="text-red-500 text-[10px] uppercase font-bold">{errors.role.message}</p>}
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase font-bold text-gray-500 tracking-widest">Years of Experience</label>
                  <input type="number" {...register('experienceYears', { valueAsNumber: true })} className="w-full bg-bg border border-border rounded-xl px-4 py-3 focus:border-brand outline-none text-sm transition-colors" />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <label className="flex items-center gap-3 p-3 bg-bg border border-border rounded-xl cursor-pointer">
                  <input type="checkbox" {...register('isFullTime')} className="w-4 h-4 accent-brand" />
                  <span className="text-[10px] font-bold uppercase tracking-widest">Full Time</span>
                </label>
                <label className="flex items-center gap-3 p-3 bg-bg border border-border rounded-xl cursor-pointer">
                  <input type="checkbox" {...register('hasLicense')} className="w-4 h-4 accent-brand" />
                  <span className="text-[10px] font-bold uppercase tracking-widest">Drivers License</span>
                </label>
                <label className="flex items-center gap-3 p-3 bg-bg border border-border rounded-xl cursor-pointer">
                  <input type="checkbox" {...register('hasTransport')} className="w-4 h-4 accent-brand" />
                  <span className="text-[10px] font-bold uppercase tracking-widest">Own Transport</span>
                </label>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] uppercase font-bold text-gray-500 tracking-widest">Why should we hire you?</label>
                <textarea 
                  {...register('statement')}
                  rows={4}
                  className="w-full bg-bg border border-border rounded-xl px-4 py-3 focus:border-brand outline-none text-sm transition-colors resize-none"
                  placeholder="Tell us about your skills, passion for cars, and reliability..."
                />
                {errors.statement && <p className="text-red-500 text-[10px] uppercase font-bold">{errors.statement.message}</p>}
              </div>
            </div>

            <div className="pt-4">
              {error && (
                <div className="flex items-center gap-2 text-red-500 text-xs font-bold mb-4 uppercase tracking-tighter">
                  <AlertCircle size={14} />
                  <span>{error}</span>
                </div>
              )}
              <Button size="xl" className="w-full" isLoading={isSubmitting}>
                Submit Application
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
