import React from 'react';

export const ShirtIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 6.75l-5.25 5.25-5.25-5.25" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v9" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14v7a2 2 0 01-2 2H7a2 2 0 01-2-2v-7z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 12l-2-3h18l-2 3" />
    </svg>
);
