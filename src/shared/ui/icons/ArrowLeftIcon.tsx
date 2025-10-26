import React from 'react';

interface ArrowLeftIconProps {
  width?: number;
  height?: number;
  className?: string;
  strokeColor?: string;
}

export const ArrowLeftIcon: React.FC<ArrowLeftIconProps> = ({ 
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
        d="M8.49988 0.750001L2.24988 7L8.49988 13.25"
        stroke={strokeColor}
        strokeWidth="2"
      />
    </svg>
  );
};
