
import React from 'react';
import { ShopifyKit } from '../types';
import { SoccerBallIcon } from './icons/SoccerBallIcon';

interface KitCardProps {
    kit: ShopifyKit;
    onSelectKit: (kit: ShopifyKit) => void;
}

export const KitCard: React.FC<KitCardProps> = ({ kit, onSelectKit }) => {
    return (
        <div 
            className="bg-white rounded-lg overflow-hidden shadow-md transform hover:-translate-y-1 transition-transform duration-300 ease-in-out group cursor-pointer hover:shadow-xl flex flex-col"
            onClick={() => onSelectKit(kit)}
        >
            <div className="relative h-64">
                <img src={kit.imageUrl} alt={`${kit.team} ${kit.name}`} className="w-full h-full object-contain p-2" />
                <div className="absolute inset-0 bg-black/5 group-hover:bg-black/10 transition-colors duration-300"></div>
            </div>
            <div className="p-5 text-center flex-grow flex flex-col">
                <div className="flex-grow">
                    <h3 className="text-3xl font-heading text-gray-900 tracking-wider">{kit.team}</h3>
                    <p className="text-md text-gray-600 font-medium">{kit.name} <span className="text-gray-400 font-normal">{kit.year}</span></p>
                </div>
                <div className="mt-4 flex flex-col items-center justify-center">
                     <div className="flex items-baseline justify-center space-x-2 mb-3">
                        <p className="text-2xl font-bold text-gray-900">${kit.price.toFixed(2)}</p>
                        {kit.originalPrice && (
                            <del className="text-md text-gray-400">${kit.originalPrice.toFixed(2)}</del>
                        )}
                    </div>
                    <button 
                        className="bg-brand-gold text-gray-900 font-body font-bold py-2 px-6 rounded-md hover:opacity-90 transition-opacity duration-300 relative overflow-hidden"
                    >
                        <div className="flex items-center justify-center space-x-2">
                            <div className="absolute left-[-20px] top-1/2 -translate-y-1/2 opacity-0 transition-all duration-300 group-hover:opacity-100 group-hover:left-4">
                                <SoccerBallIcon className="h-5 w-5 text-gray-900" />
                            </div>
                            <span className="transition-all duration-300 group-hover:ml-5">Add to Cart</span>
                        </div>
                    </button>
                    {kit.directCheckoutLink && (
                        <a
                            href={kit.directCheckoutLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-2 text-xs text-blue-600 hover:underline font-body"
                            onClick={(e) => e.stopPropagation()}
                        >
                            Direct Checkout Link
                        </a>
                    )}
                </div>
            </div>
        </div>
    );
};
