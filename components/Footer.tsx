
import React from 'react';
import { InstagramIcon } from './icons/InstagramIcon';

type Page = 'home' | 'about' | 'help' | 'contact';

interface FooterProps {
    onNavigate: (page: Page) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
    return (
        <footer className="bg-gray-900">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6">
                <div className="flex flex-col items-center justify-center space-y-3">
                    <div className="flex flex-col items-center space-y-2">
                         <p className="text-center text-sm text-gray-400 font-body">
                            &copy; {new Date().getFullYear()} OnsideKitz. All Rights Reserved.
                        </p>
                        <a 
                            href="https://www.instagram.com/OnsideKitz"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center space-x-2 text-gray-400 hover:text-brand-gold transition-colors duration-300"
                            aria-label="Visit our Instagram page"
                        >
                            <InstagramIcon className="w-5 h-5" />
                            <span className="text-sm font-body">@OnsideKitz</span>
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
};