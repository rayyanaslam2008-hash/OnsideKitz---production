
import React from 'react';
import { CartItem } from '../types';
import { XIcon } from './icons/XIcon';
import { ExclamationCircleIcon } from './icons/ExclamationCircleIcon';
import { CartItemCard } from './CartItemCard';
import { SoccerBallIcon } from './icons/SoccerBallIcon';

interface CartSidebarProps {
    isOpen: boolean;
    onClose: () => void;
    items: CartItem[];
    onRemove: (variantId: string) => void;
    onUpdateQuantity: (variantId: string, newQuantity: number) => void;
    onCheckout: () => void;
    isProcessing: boolean;
    error: string | null;
}

export const CartSidebar: React.FC<CartSidebarProps> = ({ isOpen, onClose, items, onRemove, onUpdateQuantity, onCheckout, isProcessing, error }) => {
    const subtotal = items.reduce((total, item) => total + item.kit.price * item.quantity, 0);

    const renderContent = () => {
        if (items.length === 0) {
            return (
                <div className="text-center p-8 flex flex-col items-center justify-center h-full">
                    <h3 className="text-xl font-semibold text-gray-700">Your Cart is Empty</h3>
                    <p className="text-gray-500 mt-2">Looks like you haven't added any kits yet.</p>
                    <button onClick={onClose} className="mt-6 bg-brand-gold text-gray-900 font-body font-bold py-2 px-5 rounded-md hover:opacity-90 transition-opacity">
                        Start Shopping
                    </button>
                </div>
            )
        }
        return (
            <>
                <div className="p-4 sm:p-6 flex-grow overflow-y-auto">
                    <div className="space-y-4">
                        {items.map(item => (
                            <CartItemCard 
                                key={item.variant.id}
                                item={item}
                                onRemove={onRemove}
                                onUpdateQuantity={onUpdateQuantity}
                            />
                        ))}
                    </div>
                </div>
                <div className="border-t border-gray-200 p-4 sm:p-6 bg-gray-50">
                    <div className="flex justify-between items-center text-lg font-semibold text-gray-900 mb-4">
                        <span>Subtotal</span>
                        <span>${subtotal.toFixed(2)}</span>
                    </div>
                     {error && (
                        <div className="mb-4 p-3 bg-red-50 border-l-4 border-red-400 text-red-800 flex items-start space-x-3 rounded-r-md">
                            <ExclamationCircleIcon className="h-5 w-5 text-red-500 mt-0.5 flex-shrink-0" />
                            <p className="text-sm">{error}</p>
                        </div>
                    )}
                    <button 
                        onClick={onCheckout}
                        disabled={isProcessing}
                        className="w-full bg-brand-gold text-gray-900 font-body font-bold py-3 px-4 rounded-md hover:opacity-90 transition-opacity duration-300 disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center justify-center group"
                    >
                         {isProcessing ? (
                            <>
                                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-gray-800" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                </svg>
                                Processing...
                            </>
                         ) : (
                             <>
                                <span className="mr-2">
                                    <SoccerBallIcon className="h-5 w-5 transition-transform duration-500 ease-in-out group-hover:rotate-[360deg]" />
                                </span>
                                Proceed to Checkout
                             </>
                         )}
                    </button>
                </div>
            </>
        )
    }

    return (
        <>
            <div 
                className={`fixed inset-0 bg-black/50 z-40 transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
                onClick={onClose}
            ></div>
            <div className={`fixed top-0 right-0 h-full w-full max-w-md bg-white shadow-2xl z-50 transform transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : 'translate-x-full'} flex flex-col`}>
                <div className="flex items-center justify-between border-b border-gray-200 p-4 sm:p-6">
                    <h2 className="text-2xl font-heading tracking-wider text-gray-900">Your Cart</h2>
                    <button onClick={onClose} className="text-gray-400 hover:text-gray-800 transition-colors">
                        <XIcon className="h-7 w-7" />
                    </button>
                </div>
                {renderContent()}
            </div>
        </>
    );
};
