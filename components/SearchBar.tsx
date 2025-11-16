import React from 'react';
import { SearchIcon } from './icons/SearchIcon';

interface SearchBarProps {
    value: string;
    onChange: (value: string) => void;
}

export const SearchBar: React.FC<SearchBarProps> = ({ value, onChange }) => {
    return (
        <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <SearchIcon className="h-5 w-5 text-gray-400" />
            </div>
            <input
                type="text"
                value={value}
                onChange={(e) => onChange(e.target.value)}
                placeholder="Search for a team..."
                className="w-full bg-white border border-gray-200 rounded-md py-3 pl-12 pr-4 text-gray-900 font-body focus:ring-2 focus:ring-brand-gold focus:border-brand-gold transition-shadow duration-200 shadow-sm hover:shadow-md"
                aria-label="Search for kits"
            />
        </div>
    );
};