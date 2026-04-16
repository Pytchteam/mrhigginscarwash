import React from 'react';
import { cn } from '../../lib/utils';
import { motion } from 'motion/react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  isLoading?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', isLoading, children, ...props }, ref) => {
    const variants = {
      primary: 'bg-brand text-black font-black hover:opacity-90 active:scale-[0.98]',
      secondary: 'bg-surface text-white border border-border hover:bg-border/50',
      outline: 'bg-transparent border-2 border-brand text-brand hover:bg-brand hover:text-black',
      ghost: 'bg-transparent text-gray-500 hover:text-white',
    };

    const sizes = {
      sm: 'px-4 py-2 text-[10px] rounded-[4px] tracking-[0.2em]',
      md: 'px-6 py-3 text-[11px] rounded-[4px] tracking-[0.2em]',
      lg: 'px-8 py-4 text-[12px] rounded-[4px] tracking-[0.2em]',
      xl: 'px-10 py-5 text-[14px] rounded-[4px] tracking-[0.2em]',
    };

    return (
      <button
        ref={ref}
        className={cn(
          'inline-flex items-center justify-center transition-all disabled:opacity-50 disabled:cursor-not-allowed uppercase tracking-wider',
          variants[variant],
          sizes[size],
          className
        )}
        disabled={isLoading}
        {...props}
      >
        {isLoading ? (
          <div className="w-5 h-5 border-2 border-current border-t-transparent rounded-full animate-spin mr-2" />
        ) : null}
        {children}
      </button>
    );
  }
);
