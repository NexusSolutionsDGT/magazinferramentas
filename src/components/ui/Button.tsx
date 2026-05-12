import React from 'react';
import { cn } from '../../utils/cn';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  glow?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', glow = false, children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center rounded-sm font-semibold transition-all duration-300 ease-out active:scale-[0.98]",
          // Variants
          variant === 'primary' && "bg-primary-500 text-dark-950 hover:bg-primary-600",
          variant === 'outline' && "border-2 border-primary-500/50 text-primary-500 hover:bg-primary-500/10 hover:border-primary-500",
          variant === 'ghost' && "text-gray-300 hover:text-white hover:bg-white/5",
          // Sizes
          size === 'sm' && "px-4 py-2 text-sm",
          size === 'md' && "px-6 py-3 text-base flex items-center justify-center gap-2",
          size === 'lg' && "px-8 py-4 text-lg tracking-wide uppercase flex items-center justify-center gap-2",
          size === 'xl' && "px-10 py-5 text-xl tracking-widest uppercase flex items-center justify-center gap-3",
          // Glow
          glow && variant === 'primary' && "shadow-[0_0_20px_rgba(255,230,0,0.35)] hover:shadow-[0_0_35px_rgba(255,230,0,0.55)]",
          glow && variant === 'outline' && "hover:shadow-[0_0_20px_rgba(255,230,0,0.2)]",
          className
        )}
        {...props}
      >
        {children}
      </button>
    );
  }
);
Button.displayName = "Button";
