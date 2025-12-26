
import React from 'react';

interface LogoProps {
  className?: string;
  variant?: 'light' | 'dark';
}

export const Logo: React.FC<LogoProps> = ({ className = "h-8", variant = 'light' }) => {
  const textColor = variant === 'light' ? 'text-white' : 'text-slate-900';
  const iconBg = variant === 'light' ? 'bg-white' : 'bg-[#8B5CF6]';
  const iconColor = variant === 'light' ? 'text-[#8B5CF6]' : 'text-white';

  return (
    <div className={`flex items-center gap-2 font-extrabold text-2xl tracking-tighter ${textColor} ${className}`}>
      <div className={`w-10 h-10 rounded-xl ${iconBg} flex items-center justify-center relative overflow-hidden shadow-lg shadow-indigo-500/20`}>
        <div className={`absolute inset-0 flex items-center justify-center font-black ${iconColor} text-2xl`}>
            <svg viewBox="0 0 100 100" className="w-6 h-6 fill-current">
                <path d="M10 90 L50 10 L90 90 H70 L50 45 L30 90 Z" />
            </svg>
        </div>
      </div>
      <span className="uppercase tracking-widest text-xl">Nitro<span className="text-[#8B5CF6]">ads</span></span>
    </div>
  );
};
