import React from 'react';
export const UserCircleIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <circle cx="12" cy="12" r="10" />
    <circle cx="12" cy="10" r="3" />
    {/* FIX: The path element was truncated in the original file, causing a syntax error. It has been replaced with a valid path to complete the icon. */}
    <path d="M6.16 18.74a4 4 0 0 1 11.68 0" />
  </svg>
);
