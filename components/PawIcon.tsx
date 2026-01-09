
import React from 'react';

interface PawIconProps {
  className?: string;
  size?: number;
}

const PawIcon: React.FC<PawIconProps> = ({ className = "w-6 h-6", size }) => {
  return (
    <svg 
      viewBox="0 0 24 24" 
      fill="currentColor" 
      className={className}
      style={size ? { width: size, height: size } : {}}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M12,18C10.6,18,9.5,16.9,9.5,15.5S10.6,13,12,13s2.5,1.1,2.5,2.5S13.4,18,12,18z M12,14c-0.8,0-1.5,0.7-1.5,1.5 s0.7,1.5,1.5,1.5s1.5-0.7,1.5-1.5S12.8,14,12,14z"/>
      <path d="M7,14c-1.1,0-2-0.9-2-2s0.9-2,2-2s2,0.9,2,2S8.1,14,7,14z M7,11c-0.6,0-1,0.4-1,1s0.4,1,1,1s1-0.4,1-1S7.6,11,7,11z"/>
      <path d="M17,14c-1.1,0-2-0.9-2-2s0.9-2,2-2s2,0.9,2,2S18.1,14,17,14z M17,11c-0.6,0-1,0.4-1,1s0.4,1,1,1s1-0.4,1-1S17.6,11,17,11z"/>
      <path d="M9,9C7.9,9,7,8.1,7,7s0.9-2,2-2s2,0.9,2,2S10.1,9,9,9z M9,6C8.4,6,8,6.4,8,7s0.4,1,1,1s1-0.4,1-1S9.6,6,9,6z"/>
      <path d="M15,9c-1.1,0-2-0.9-2-2s0.9-2,2-2s2,0.9,2,2S16.1,9,15,9z M15,6c-0.6,0-1,0.4-1,1s0.4,1,1,1s1-0.4,1-1S15.6,6,15,6z"/>
    </svg>
  );
};

export default PawIcon;
