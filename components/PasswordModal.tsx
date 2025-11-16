import React, { useState, FormEvent } from 'react';
import { XIcon } from './icons/XIcon';
import { LockClosedIcon } from './icons/LockClosedIcon';

interface PasswordModalProps {
    onClose: () => void;
    onSubmit: (password: string) => void;
    error: string | null;
}

export const PasswordModal: React.FC<PasswordModalProps> = ({ onClose, onSubmit, error }) => {
    const [password, setPassword] = useState('');

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        onSubmit(password);
    };

    return (
        <div className="fixed inset-0 bg-black/50 z-30 flex items-center justify-center p-4 backdrop-blur-sm font-body" onClick={onClose}>
            <div className="relative bg-white rounded-xl shadow-2xl w-full max-w-sm border border-gray-200" onClick={(e) => e.stopPropagation()}>
                <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-gray-800 transition-colors">
                    <XIcon />
                </button>

                <div className="p-8">
                    <div className="text-center mb-6">
                        <div className="inline-block p-3 bg-gray-100 rounded-full mb-3">
                            <LockClosedIcon className="w-8 h-8 text-gray-500" />
                        </div>
                        <h2 className="text-3xl font-heading tracking-wider text-gray-900">Admin Access</h2>
                        <p className="text-gray-500 mt-1">Please enter the password to continue.</p>
                    </div>

                    <form onSubmit={handleSubmit}>
                        <div className="space-y-4">
                            <div>
                                <label htmlFor="password" className="sr-only">Password</label>
                                <input 
                                    type="password" 
                                    id="password" 
                                    value={password} 
                                    onChange={(e) => setPassword(e.target.value)} 
                                    className={`w-full text-center bg-gray-100 border ${error ? 'border-red-500' : 'border-gray-200'} rounded-md p-3 text-gray-900 focus:ring-2 focus:ring-brand-gold focus:border-brand-gold transition`}
                                    placeholder="••••••••"
                                    autoFocus
                                />
                                {error && <p className="text-red-500 text-xs mt-2 text-center">{error}</p>}
                            </div>
                        </div>
                        <div className="mt-6">
                            <button type="submit" className="w-full bg-brand-gold text-gray-900 font-body font-bold py-3 px-4 rounded-md hover:opacity-90 transition-opacity duration-300 disabled:bg-gray-400 flex items-center justify-center group">
                                Unlock
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};
