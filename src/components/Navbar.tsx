import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
    onScrollTo: (id: string) => void;
}

export default function Navbar({ onScrollTo }: NavbarProps) {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 50);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleNav = (item: string) => {
        onScrollTo(item.toLowerCase());
        setIsMenuOpen(false);
    };

    return (
        <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-md py-3' : 'bg-transparent py-6'}`}>
            <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
                <div className="flex items-center space-x-3">
                    <img src="/logo_nv.jpg" alt="Logo Nicolas V." className="w-10 h-10 rounded-sm object-cover" />
                    <span className={`text-2xl font-serif font-bold tracking-tight ${scrolled ? 'text-brand-primary' : 'text-brand-primary'}`}>Nicolas V.</span>
                </div>

                <div className="hidden md:flex items-center space-x-10">
                    {['Accueil', 'Bilan', 'Solutions', 'Confiance'].map((item) => (
                        <button
                            key={item}
                            onClick={() => handleNav(item)}
                            className="text-sm font-medium text-gray-600 hover:text-brand-secondary transition-colors uppercase tracking-widest"
                        >
                            {item}
                        </button>
                    ))}
                    <button
                        onClick={() => handleNav('contact')}
                        className="btn-primary py-2 px-5 text-sm"
                    >
                        Prendre RDV
                    </button>
                </div>

                <button className="md:hidden text-brand-primary" onClick={() => setIsMenuOpen(!isMenuOpen)} aria-label="Menu">
                    {isMenuOpen ? <X /> : <Menu />}
                </button>
            </div>

            <AnimatePresence>
                {isMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-white border-t border-gray-100 overflow-hidden"
                    >
                        <div className="flex flex-col p-6 space-y-4">
                            {['Accueil', 'Bilan', 'Solutions', 'Confiance', 'Contact'].map((item) => (
                                <button
                                    key={item}
                                    onClick={() => handleNav(item)}
                                    className="text-left py-2 text-lg font-serif text-brand-primary"
                                >
                                    {item}
                                </button>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}
