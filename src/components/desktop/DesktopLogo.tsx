import React from 'react';

export const DesktopLogo: React.FC<{ size?: number; className?: string }> = ({
  size = 28,
  className = '',
}) => {
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
      >
        {/* Outer Hexagonal Grid Frame */}
        <polygon
          points="20,2 36,11 36,29 20,38 4,29 4,11"
          stroke="#46C590"
          strokeWidth="2"
          strokeOpacity="0.4"
          fill="#132023"
        />

        {/* Energy Pulse Circuit Path */}
        <path
          d="M20 7L20 16L27 20L20 24L20 33"
          stroke="#46C590"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Sustainability Leaf Geometry */}
        <path
          d="M13 14C13 14 17 17 20 16C20 16 20 22 15 25C13 22 12 18 13 14Z"
          fill="#46C590"
          fillOpacity="0.85"
        />

        {/* Node Points */}
        <circle cx="20" cy="7" r="2" fill="#46C590" />
        <circle cx="27" cy="20" r="2.5" fill="#FFFFFF" />
        <circle cx="20" cy="33" r="2" fill="#46C590" />
      </svg>
    </div>
  );
};
