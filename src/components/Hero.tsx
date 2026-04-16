import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, ShieldCheck, Target, Users } from 'lucide-react';

interface HeroProps {
    onScrollTo: (id: string) => void;
}

export default function Hero({ onScrollTo }: HeroProps) {
    return (
        <section id="accueil" className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
            <div className="absolute top-0 right-0 w-1/2 h-full bg-brand-accent -z-10 hidden lg:block" />
            <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <span className="inline-block px-4 py-1 bg-brand-accent text-brand-secondary text-xs font-bold uppercase tracking-widest mb-6 rounded-full">
                        Pédagogie &amp; Stratégie Patrimoniale
                    </span>
                    <h1 className="text-5xl md:text-7xl font-serif text-brand-primary leading-[1.1] mb-8">
                        Donnez du sens à votre <span className="text-brand-secondary italic">patrimoine</span>.
                    </h1>
                    <p className="text-xl text-gray-600 mb-10 leading-relaxed max-w-lg">
                        Nicolas V. vous accompagne pour structurer votre budget, optimiser votre fiscalité et préparer vos projets de vie avec clarté et indépendance.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4">
                        <button onClick={() => onScrollTo('bilan')} className="btn-primary flex items-center justify-center">
                            Faire mon bilan gratuit
                            <ArrowRight className="w-4 h-4 ml-2" />
                        </button>
                        <button onClick={() => onScrollTo('confiance')} className="btn-secondary flex items-center justify-center">
                            En savoir plus
                        </button>
                    </div>

                    <div className="mt-12 flex items-center space-x-8 text-gray-400">
                        <div className="flex items-center">
                            <ShieldCheck className="w-5 h-5 mr-2 text-brand-secondary" />
                            <span className="text-xs uppercase tracking-widest font-medium">Indépendance</span>
                        </div>
                        <div className="flex items-center">
                            <Target className="w-5 h-5 mr-2 text-brand-secondary" />
                            <span className="text-xs uppercase tracking-widest font-medium">Pédagogie</span>
                        </div>
                        <div className="flex items-center">
                            <Users className="w-5 h-5 mr-2 text-brand-secondary" />
                            <span className="text-xs uppercase tracking-widest font-medium">Accompagnement</span>
                        </div>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="relative"
                >
                    <div className="aspect-[4/5] bg-gray-200 rounded-sm overflow-hidden shadow-2xl relative">
                        <img
                            src="/nicolas_v_profile.jpg"
                            alt="Nicolas V. — Conseiller Patrimonial Indépendant"
                            className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                        />
                        <div className="absolute bottom-0 left-0 w-full p-8 bg-gradient-to-t from-brand-primary/80 to-transparent text-white">
                            <p className="font-serif text-2xl">Nicolas V.</p>
                            <p className="text-sm text-gray-300 uppercase tracking-widest">Conseil Indépendant</p>
                        </div>
                    </div>
                    <div className="absolute -top-6 -right-6 w-32 h-32 border-t-2 border-r-2 border-brand-secondary -z-10" />
                    <div className="absolute -bottom-6 -left-6 w-32 h-32 border-b-2 border-l-2 border-brand-secondary -z-10" />
                </motion.div>
            </div>
        </section>
    );
}
