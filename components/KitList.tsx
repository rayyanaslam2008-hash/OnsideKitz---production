
import React from 'react';
import { ShopifyKit } from '../types';
import { KitCard } from './KitCard';

interface KitListProps {
    kits: ShopifyKit[];
    onSelectKit: (kit: ShopifyKit) => void;
}

export const KitList: React.FC<KitListProps> = ({ kits, onSelectKit }) => {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {kits.map(kit => (
                <KitCard key={kit.id} kit={kit} onSelectKit={onSelectKit} />
            ))}
        </div>
    );
};