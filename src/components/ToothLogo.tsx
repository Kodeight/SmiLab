import React from 'react';

interface ToothLogoProps {
  className?: string;
  iconClassName?: string;
}

export const ToothLogoIcon: React.FC<{ className?: string }> = ({ className = "w-5 h-5" }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path
      d="M12 2.25C8.8 2.25 6.2 4.15 6.2 7.5C6.2 10.8 7.2 15.2 8.1 18.2C8.6 19.8 9.7 21.75 11 21.75C11.6 21.75 11.8 20.2 12 18.8C12.2 20.2 12.4 21.75 13 21.75C14.3 21.75 15.4 19.8 15.9 18.2C16.8 15.2 17.8 10.8 17.8 7.5C17.8 4.15 15.2 2.25 12 2.25Z"
      fill="rgba(255, 255, 255, 0.25)"
    />
    <path d="M10 8.5C10.5 7.8 11.2 7.5 12 7.5C12.8 7.5 13.5 7.8 14 8.5" />
  </svg>
);

export const ToothLogoBadge: React.FC<ToothLogoProps> = ({
  className = "w-9 h-9 rounded-2xl",
  iconClassName = "w-5 h-5"
}) => {
  return (
    <div className={`bg-gradient-to-tr from-blue-600 via-blue-500 to-sky-400 flex items-center justify-center text-white shadow-md shadow-blue-500/25 group-hover:scale-105 transition-transform ${className}`}>
      <ToothLogoIcon className={iconClassName} />
    </div>
  );
};
