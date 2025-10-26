import React from 'react';

interface ArrowRightIconProps {
  width?: number;
  height?: number;
  className?: string;
  strokeColor?: string;
}

export const ArrowRightIcon: React.FC<ArrowRightIconProps> = ({ 
  width = 10, 
  height = 14, 
  className,
  strokeColor = "#42567A"
}) => {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 10 14"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        d="M1.50012 0.750001L7.75012 7L1.50012 13.25"
        stroke={strokeColor}
        strokeWidth="2"
      />
    </svg>
  );
};
