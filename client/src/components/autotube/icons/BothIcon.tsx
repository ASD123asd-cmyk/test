
import React from 'react';

export const BothIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <rect x="2" y="7" width="14" height="10" rx="2" ry="2" />
    <path d="M16 17h2a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2" />
    <path d="M7 12h2" />
    <path d="M12 7v10" />
  </svg>
);
