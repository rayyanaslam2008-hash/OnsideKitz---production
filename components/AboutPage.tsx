import React from 'react';
import { IMAGES } from '../images';

export const AboutPage: React.FC = () => {
    return (
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
            <div className="max-w-5xl mx-auto bg-white/95 backdrop-blur-sm p-8 md:p-12 rounded-xl shadow-lg">
                <div className="grid md:grid-cols-2 md:gap-16 items-center">
                    <div className="mb-8 md:mb-0">
                        <img 
                            src={IMAGES.ABOUT_HERO}
                            alt="A soccer ball on a field"
                            className="rounded-lg shadow-md w-full h-full object-cover"
                        />
                    </div>
                    <div>
                        <div className="text-center md:text-left">
                            <h1 className="text-5xl font-heading tracking-wider text-gray-900 sm:text-6xl">
                                The OnsideKitz Story
                            </h1>
                             <div className="w-24 h-1 bg-brand-gold my-4 mx-auto md:mx-0"></div>
                            <p className="mt-6 text-xl text-gray-600 font-body">
                                Born from a passion that extends beyond the 90 minutes.
                            </p>
                        </div>

                        <div className="mt-8 prose prose-lg max-w-none prose-p:text-gray-700 prose-p:font-body prose-headings:font-heading prose-headings:text-gray-900 prose-strong:text-gray-900">
                            <p>
                                It all began at West Hill Public School in 2025. Among the noise of crowded halls and forgotten dreams, one student sat with an idea that felt bigger than himself — but with no clue how to make it real. Days turned into weeks, and the idea started to fade like chalk on a board. Still, he couldn’t let it go.
                            </p>
                            <p>
                                After countless late nights and quiet moments of doubt, he finally discovered a way to bring his vision to life — a small shop where anyone could buy their favourite jerseys without breaking the bank. What started as a distant dream slowly took shape, piece by piece.
                            </p>
                            <p>
                                And by the year’s end, against every setback and second thought, the <strong>OnsideKitz</strong> project finally came alive — not just as a business, but as proof that even the smallest spark of hope can survive the hardest year.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};