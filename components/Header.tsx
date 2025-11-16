
import React from 'react';
import { ShoppingCartIcon } from './icons/ShoppingCartIcon';

type Page = 'home' | 'about' | 'admin' | 'help' | 'contact';

interface HeaderProps {
    onNavigate: (page: Page) => void;
    currentPage: Page;
    cartItemCount: number;
    onCartClick: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onNavigate, currentPage, cartItemCount, onCartClick }) => {
    const navLinkClasses = (page: Page) => 
        `cursor-pointer text-sm font-body font-medium tracking-wider uppercase transition-colors hover:text-brand-gold ${currentPage === page ? 'text-brand-gold' : 'text-gray-700'}`;

    return (
        <header className="bg-white/80 backdrop-blur-sm sticky top-0 z-20 shadow-sm">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-20">
                    <div 
                        className="text-4xl font-heading tracking-[0.2em] text-gray-900 cursor-pointer"
                        onClick={() => onNavigate('home')}
                    >
                        OnsideKitz
                    </div>
                    <div className="flex items-center space-x-8">
                        <nav className="flex items-center space-x-8">
                            <button onClick={() => onNavigate('home')} className={navLinkClasses('home')}>
                                Shop
                            </button>
                            <button onClick={() => onNavigate('about')} className={navLinkClasses('about')}>
                                About
                            </button>
                            <button onClick={() => onNavigate('help')} className={navLinkClasses('help')}>
                                Help
                            </button>
                             <button onClick={() => onNavigate('contact')} className={navLinkClasses('contact')}>
                                Contact
                            </button>
                        </nav>
                        <div className="h-6 w-px bg-gray-200"></div>
                        <button onClick={onCartClick} className="relative text-gray-600 hover:text-brand-gold transition-colors" aria-label={`Open cart with ${cartItemCount} items`}>
                            <ShoppingCartIcon className="h-7 w-7" />
                            {cartItemCount > 0 && (
                                <span className="absolute -top-1 -right-2 bg-brand-gold text-gray-900 text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                                    {cartItemCount}
                                </span>
                            )}
                        </button>
                    </div>
                </div>
            </div>
        </header>
    );
};
