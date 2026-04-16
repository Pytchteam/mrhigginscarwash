import React, { useState, useRef } from 'react';
import { motion } from 'motion/react';
import { cn } from '../../lib/utils';

interface BeforeAfterSliderProps {
  before: string;
  after: string;
  labelBefore?: string;
  labelAfter?: string;
}

export default function BeforeAfterSlider({ 
  before, 
  after, 
  labelBefore = "Before", 
  labelAfter = "After" 
}: BeforeAfterSliderProps) {
  const [position, setPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    setPosition((x / rect.width) * 100);
  };

  const onMouseMove = (e: React.MouseEvent) => handleMove(e.clientX);
  const onTouchMove = (e: React.TouchEvent) => handleMove(e.touches[0].clientX);

  return (
    <div 
      ref={containerRef}
      className="relative aspect-video rounded-3xl overflow-hidden cursor-ew-resize select-none border border-border group"
      onMouseMove={onMouseMove}
      onTouchMove={onTouchMove}
    >
      {/* After Image (Background) */}
      <img 
        src={after} 
        alt="After" 
        className="absolute inset-0 w-full h-full object-cover"
        referrerPolicy="no-referrer"
      />
      
      {/* Before Image (Clip) */}
      <div 
        className="absolute inset-0 w-full h-full"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      >
        <img 
          src={before} 
          alt="Before" 
          className="absolute inset-0 w-full h-full object-cover grayscale-[0.5]"
          referrerPolicy="no-referrer"
        />
      </div>

      {/* Slider Bar */}
      <div 
        className="absolute top-0 bottom-0 w-1 bg-brand neon-glow pointer-events-none"
        style={{ left: `${position}%` }}
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-brand text-black flex items-center justify-center shadow-2xl">
          <div className="flex gap-0.5">
            <div className="w-0.5 h-4 bg-black/50 rounded-full" />
            <div className="w-0.5 h-4 bg-black/50 rounded-full" />
          </div>
        </div>
      </div>

      {/* Labels */}
      <div className="absolute top-4 left-4 glass-morphism px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest text-white/50">
        {labelBefore}
      </div>
      <div className="absolute top-4 right-4 glass-morphism px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest text-brand">
        {labelAfter}
      </div>
    </div>
  );
}
