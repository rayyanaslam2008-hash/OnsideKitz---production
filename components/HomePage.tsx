
import React, { useState } from 'react';
import { ShopifyKit } from '../types';
import { KitList } from './KitList';
import { IMAGES } from '../images';
import { SearchBar } from './SearchBar';
import { Loader } from './Loader';

interface HomePageProps {
    kits: ShopifyKit[];
    onSelectKit: (kit: ShopifyKit) => void;
    isLoading: boolean;
    error: string | null;
}

export const HomePage: React.FC<HomePageProps> = ({ kits, onSelectKit, isLoading, error }) => {
    const [searchQuery, setSearchQuery] = useState('');

    const filteredKits = kits.filter(kit =>
        kit.team.toLowerCase().includes(searchQuery.toLowerCase()) ||
        kit.name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const renderContent = () => {
        if (isLoading) {
            return <Loader message="Fetching the latest kits from Shopify..." />;
        }
        if (error) {
            return (
                <div className="text-center py-10">
                    <h3 className="text-2xl font-semibold text-red-600">Something went wrong</h3>
                    <p className="text-gray-500 mt-2 max-w-xl mx-auto">{error}</p>
                </div>
            )
        }
        if (kits.length > 0 && filteredKits.length === 0) {
            return (
                <div className="text-center py-10">
                    <h3 className="text-2xl font-semibold text-gray-700">No Kits Found</h3>
                    <p className="text-gray-500 mt-2">
                        Try adjusting your search for "{searchQuery}".
                    </p>
                </div>
            )
        }
        if (kits.length === 0 && !isLoading) {
             return (
                <div className="text-center py-10">
                    <h3 className="text-2xl font-semibold text-gray-700">No Kits Available</h3>
                    <p className="text-gray-500 mt-2">
                       There are no kits to display at the moment. Please check back later.
                    </p>
                </div>
            )
        }
        return <KitList kits={filteredKits} onSelectKit={onSelectKit} />;
    };

    return (
        <>
            <section className="relative h-[60vh] flex items-center justify-center text-center text-white overflow-hidden bg-black">
                <div className="absolute inset-0">
                    <img 
                        src={IMAGES.HERO_BACKGROUND} 
                        alt="Soccer pitch background" 
                        className="w-full h-full object-cover opacity-40"
                    />
                    <div className="absolute inset-0 bg-black/60"></div>
                </div>
                <div className="relative z-10 p-4">
                    <h1 className="text-5xl md:text-7xl font-heading tracking-wider text-white drop-shadow-lg">
                        Premium Soccer Jerseys
                    </h1>
                    <p className="mt-4 max-w-xl mx-auto text-lg md:text-xl text-gray-200 font-body">
                        Affordable kits from the world's biggest clubs. Wear your passion.
                    </p>
                </div>
            </section>
            <div>
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
                    <h2 className="text-5xl font-heading tracking-wider text-center mb-6 text-gray-900">
                        Latest Kits
                    </h2>
                    <div className="max-w-xl mx-auto mb-12">
                       <SearchBar value={searchQuery} onChange={setSearchQuery} />
                    </div>
                    
                    {renderContent()}
                </div>
            </div>
        </>
    );
};