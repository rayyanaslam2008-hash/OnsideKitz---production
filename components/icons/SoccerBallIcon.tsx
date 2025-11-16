import React from 'react';

export const SoccerBallIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    viewBox="0 0 512 512" 
    fill="currentColor"
    {...props}
  >
    <path d="M256 512c141.4 0 256-114.6 256-256S397.4 0 256 0S0 114.6 0 256s114.6 256 256 256zM135.2 393.6l48.8-112.8 69.3 69.3-112.8 48.8-5.3-5.3zM256 320l-69.3-69.3 48.8-112.8L256 224l20.5-86.1 48.8 112.8L256 320zm146.1-23.9L332.8 183.2l48.8-112.8 5.3 5.3L332.8 248.8l69.3 69.3zm-101.3 84.2l-69.3-69.3 112.8-48.8 5.3 5.3-48.8 112.8z"/>
  </svg>
);