
import React from 'react';
import { CartItem } from '../types';
import { TrashIcon } from './icons/TrashIcon';

interface CartItemCardProps {
    item: CartItem;
    onRemove: (variantId: string) => void;
    onUpdateQuantity: (variantId: string, newQuantity: number) => void;
}

export const CartItemCard: React.FC<CartItemCardProps> = ({ item, onRemove, onUpdateQuantity }) => {
    return (
        <div className="flex items-start space-x-4 bg-white p-3 rounded-lg border border-gray-100">
            <div className="w-20 h-20 flex-shrink-0 bg-gray-100 rounded-md flex items-center justify-center">
                <img src={item.kit.imageUrl} alt={item.kit.name} className="w-full h-full object-contain" />
            </div>
            <div className="flex-grow">
                <div className="flex justify-between items-start">
                    <div>
                        <h4 className="font-semibold text-gray-800 leading-tight">{item.kit.team}</h4>
                        <p className="text-sm text-gray-500">{item.kit.name}</p>
                        <p className="text-sm text-gray-500">Size: {item.variant.title}</p>
                    </div>
                    <p className="font-bold text-gray-900">${(item.kit.price * item.quantity).toFixed(2)}</p>
                </div>
                <div className="flex items-center justify-between mt-2">
                    <div className="flex items-center border border-gray-200 rounded-md">
                        <button 
                            onClick={() => onUpdateQuantity(item.variant.id, item.quantity - 1)}
                            className="px-2 py-1 text-gray-600 hover:bg-gray-100 rounded-l-md"
                            aria-label="Decrease quantity"
                        >
                            -
                        </button>
                        <span className="px-3 py-1 text-sm font-medium">{item.quantity}</span>
                         <button 
                            onClick={() => onUpdateQuantity(item.variant.id, item.quantity + 1)}
                            className="px-2 py-1 text-gray-600 hover:bg-gray-100 rounded-r-md"
                            aria-label="Increase quantity"
                        >
                            +
                        </button>
                    </div>
                    <button 
                        onClick={() => onRemove(item.variant.id)}
                        className="text-gray-400 hover:text-red-500 transition-colors p-1"
                        aria-label="Remove item"
                    >
                        <TrashIcon className="h-5 w-5" />
                    </button>
                </div>
            </div>
        </div>
    );
};
