
import React, { useState } from 'react';
import { ShopifyKit, ShopifyKitVariant } from '../types';
import { XIcon } from './icons/XIcon';
import { ShirtIcon } from './icons/ShirtIcon';
import { SoccerBallIcon } from './icons/SoccerBallIcon';
import { ExclamationCircleIcon } from './icons/ExclamationCircleIcon';
import { ShoppingCartIcon } from './icons/ShoppingCartIcon';

interface SizeSelectionModalProps {
    kit: ShopifyKit;
    onClose: () => void;
    onAddToCart: (kit: ShopifyKit, variant: ShopifyKitVariant) => void;
    isProcessing: boolean;
    error: string | null;
}

export const SizeSelectionModal: React.FC<SizeSelectionModalProps> = ({ kit, onClose, onAddToCart, isProcessing, error }) => {
    const [selectedSize, setSelectedSize] = useState<string | null>(null);

    const handleProceed = () => {
        const variant = kit.variants.find(v => v.title === selectedSize);
        if (variant && !isProcessing) {
            onAddToCart(kit, variant);
        }
    };

    const availableSizes = kit.variants.map(v => v.title);

    return (
        <div className="fixed inset-0 bg-black/50 z-30 flex items-center justify-center p-4 backdrop-blur-sm font-body" onClick={onClose}>
            <div className="relative bg-white rounded-xl shadow-2xl w-full max-w-md border border-gray-200" onClick={(e) => e.stopPropagation()}>
                <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-gray-800 transition-colors">
                    <XIcon />
                </button>

                <div className="p-8">
                    <div className="text-center mb-6">
                         <div className="inline-block p-3 bg-gray-100 rounded-full mb-3">
                            <ShirtIcon className="w-8 h-8 text-gray-500" />
                        </div>
                        <h2 className="text-4xl font-heading tracking-wider text-gray-900">{kit.team}</h2>
                        <p className="text-gray-500 mt-1">{kit.name} ({kit.year})</p>
                    </div>

                    <div className="flex justify-center items-center my-6">
                        <img src={kit.imageUrl} alt={`${kit.team} kit`} className="h-48 object-contain" />
                    </div>

                    <div className="space-y-4">
                        <div>
                            <label htmlFor="size" className="block text-sm font-medium text-gray-700 text-center mb-2">Select Your Size</label>
                            {availableSizes.length > 0 ? (
                                <div className="grid grid-cols-5 gap-2">
                                    {availableSizes.map((size) => (
                                        <button
                                            key={size}
                                            onClick={() => setSelectedSize(size)}
                                            className={`p-3 text-center rounded-md font-semibold text-sm border-2 transition-all duration-200 ${
                                                selectedSize === size
                                                    ? 'bg-brand-gold border-brand-gold text-gray-900 ring-2 ring-offset-1 ring-brand-gold'
                                                    : 'bg-white border-gray-200 text-gray-700 hover:border-gray-400'
                                            }`}
                                        >
                                            {size}
                                        </button>
                                    ))}
                                </div>
                            ) : (
                                <p className="text-center text-gray-500 bg-gray-100 p-3 rounded-md">No sizes available for this kit.</p>
                            )}
                        </div>
                    </div>

                    {error && (
                        <div className="mt-4 p-3 bg-red-50 border-l-4 border-red-400 text-red-800 flex items-start space-x-3 rounded-r-md">
                            <ExclamationCircleIcon className="h-5 w-5 text-red-500 mt-0.5 flex-shrink-0" />
                            <p className="text-sm">{error}</p>
                        </div>
                    )}
                    
                    <div className="mt-8">
                        <button 
                            onClick={handleProceed} 
                            disabled={!selectedSize || isProcessing || availableSizes.length === 0}
                            className="w-full bg-brand-gold text-gray-900 font-body font-bold py-3 px-4 rounded-md hover:opacity-90 transition-opacity duration-300 disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center justify-center group"
                        >
                            {isProcessing ? (
                                <>
                                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-gray-800" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                    </svg>
                                    Adding to Cart...
                                </>
                             ) : (
                                <>
                                    <span className="mr-2">
                                        <ShoppingCartIcon className="h-5 w-5" />
                                    </span>
                                    {`Add to Cart - $${kit.price.toFixed(2)}`}
                                </>
                             )}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};
