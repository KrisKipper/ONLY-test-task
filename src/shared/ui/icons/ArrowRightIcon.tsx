import React from 'react';

interface ArrowRightIconProps {
  width?: number;
  height?: number;
  className?: string;
}

export const ArrowRightIcon: React.FC<ArrowRightIconProps> = ({ 
  width = 10, 
  height = 14, 
  className 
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
        stroke="#42567A"
        strokeWidth="2"
      />
    </svg>
  );
};
