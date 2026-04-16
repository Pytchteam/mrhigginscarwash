import React from 'react';

const faqs = [
  { q: "Where do you operate?", a: "We are 100% mobile and service Kingston, St. Andrew, and St. Catherine (Portmore & Spanish Town)." },
  { q: "Do you need my water or electricity?", a: "No. Our mobile units are fully self-contained with high-pressure water tanks and silent generators. We only need space to work." },
  { q: "How long does a full detail take?", a: "A standard Full Detail takes 3-4 hours, while a Machine Buffing restoration can take up to 7 hours depending on the paint condition." },
  { q: "Do you detail in the rain?", a: "We can perform interior work under shelter, but for exterior work and buffing, we may need to reschedule if weather is severe to ensure the best results." },
  { q: "How do I pay?", a: "We accept Cash, Bank Transfers, and specialized Online Payments for instant slot bookings." }
];

export default function FAQ() {
  return (
    <div className="pt-32 pb-20 px-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="font-display text-5xl md:text-7xl uppercase tracking-tighter mb-12 text-center">Frequently Asked <span className="text-brand">Questions</span></h1>
        <div className="space-y-6">
          {faqs.map((faq, i) => (
            <div key={i} className="p-8 glass-morphism rounded-3xl border border-border">
              <h3 className="text-white font-bold text-lg mb-4 uppercase tracking-tight">{faq.q}</h3>
              <p className="text-gray-400 font-medium leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
