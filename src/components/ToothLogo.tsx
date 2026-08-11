import React from 'react';

interface ToothLogoProps {
  className?: string;
  iconClassName?: string;
}

export const ToothLogoIcon: React.FC<{ className?: string }> = ({ className = "w-6 h-6" }) => (
  <svg
    viewBox="0 0 512 512"
    fill="none"
    className={className}
  >
    <defs>
      <linearGradient id="toothGradientComponent" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#38BDF8" />
        <stop offset="45%" stopColor="#0284C7" />
        <stop offset="85%" stopColor="#0066FF" />
        <stop offset="100%" stopColor="#0040C0" />
      </linearGradient>

      <linearGradient id="overlayGradientComponent" x1="0%" y1="100%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#E0F2FE" stopOpacity="0.9" />
        <stop offset="50%" stopColor="#38BDF8" stopOpacity="0.8" />
        <stop offset="100%" stopColor="#0284C7" stopOpacity="0.95" />
      </linearGradient>

      <linearGradient id="shineGradientComponent" x1="20%" y1="0%" x2="80%" y2="100%">
        <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.85" />
        <stop offset="50%" stopColor="#7DD3FC" stopOpacity="0.4" />
        <stop offset="100%" stopColor="#0284C7" stopOpacity="0" />
      </linearGradient>
    </defs>

    <g transform="translate(16, 16)">
      <path
        d="M240 65 
           C 160 15, 80 50, 65 140
           C 50 230, 85 330, 125 410
           C 140 440, 175 440, 185 400
           C 200 340, 225 320, 240 320
           C 255 320, 280 340, 295 400
           C 305 440, 340 440, 355 410
           C 395 330, 430 230, 415 140
           C 400 50, 320 15, 240 65 Z"
        fill="url(#toothGradientComponent)"
      />

      <path
        d="M 120 140 
           C 170 80, 310 80, 360 140
           C 410 200, 390 280, 320 310
           C 270 330, 210 320, 160 270
           C 110 220, 90 170, 120 140 Z"
        fill="url(#overlayGradientComponent)"
        opacity="0.85"
      />

      <path
        d="M 240 120
           C 280 120, 320 150, 310 200
           C 300 240, 260 260, 240 260
           C 220 260, 180 240, 170 200
           C 160 150, 200 120, 240 120 Z"
        fill="#FFFFFF"
      />

      <path
        d="M 140 100 
           C 180 60, 300 60, 340 100
           C 290 85, 190 85, 140 100 Z"
        fill="url(#shineGradientComponent)"
      />

      <g transform="translate(385, 165)">
        <path d="M 0 -32 C 2 -10, 10 -2, 32 0 C 10 2, 2 10, 0 32 C -2 10, -10 2, -32 0 C -10 -2, -2 -10, 0 -32 Z" fill="#00C6FF" />
        <path d="M 0 -22 C 1 -7, 7 -1, 22 0 C 7 1, 1 7, 0 22 C -1 7, -7 1, -22 0 C -7 -1, -1 -7, 0 -22 Z" fill="#FFFFFF" />
      </g>
    </g>
  </svg>
);

export const ToothLogoBadge: React.FC<ToothLogoProps> = ({
  className = "w-10 h-10 rounded-2xl",
  iconClassName = "w-7 h-7"
}) => {
  return (
    <div className={`bg-white border border-slate-200/80 p-1 flex items-center justify-center shadow-md group-hover:scale-105 transition-transform ${className}`}>
      <ToothLogoIcon className={iconClassName} />
    </div>
  );
};
