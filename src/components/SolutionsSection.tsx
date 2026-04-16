import React from 'react';
import { motion } from 'motion/react';
import { ChevronRight } from 'lucide-react';
import { SOLUTIONS } from '../constants';

interface SolutionsSectionProps {
    onScrollTo: (id: string) => void;
}

export default function SolutionsSection({ onScrollTo }: SolutionsSectionProps) {
    return (
        <section id="solutions" className="py-24 bg-white">
            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-4xl font-serif text-brand-primary mb-6">Des solutions au service de votre stratégie</h2>
                    <p className="text-lg text-gray-600">
                        Le produit n'est qu'un outil. Ma valeur réside dans la sélection et l'assemblage de solutions adaptées à votre situation unique.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {SOLUTIONS.map((sol, i) => (
                        <motion.div
                            key={i}
                            whileHover={{ y: -10 }}
                            className="p-8 border border-gray-100 rounded-sm shadow-sm hover:shadow-xl transition-all bg-white flex flex-col h-full"
                        >
                            <div className="mb-6">
                                <span className="text-xs font-bold text-brand-secondary uppercase tracking-widest">{sol.subtitle}</span>
                                <h3 className="text-2xl font-serif text-brand-primary mt-1">{sol.title}</h3>
                            </div>
                            <p className="text-gray-600 text-sm mb-8 flex-grow leading-relaxed">{sol.description}</p>
                            <ul className="space-y-2 mb-8">
                                {sol.benefits.map((b, j) => (
                                    <li key={j} className="text-xs text-gray-500 flex items-center">
                                        <div className="w-1 h-1 bg-brand-secondary rounded-full mr-2" />
                                        {b}
                                    </li>
                                ))}
                            </ul>
                            <button
                                onClick={() => onScrollTo('contact')}
                                className="text-sm font-bold text-brand-primary flex items-center hover:text-brand-secondary transition-colors"
                            >
                                En savoir plus
                                <ChevronRight className="w-4 h-4 ml-1" />
                            </button>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
