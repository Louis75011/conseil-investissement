import React from 'react';

export default function Footer() {
    return (
        <footer className="bg-gray-50 py-12 border-t border-gray-100">
            <div className="max-w-7xl mx-auto px-6">
                <div className="flex flex-col md:flex-row justify-between items-center gap-8">
                    <div className="flex items-center space-x-3">
                        <img src="/logo_nv.jpg" alt="Logo Nicolas V." className="w-8 h-8 rounded-sm object-cover" />
                        <span className="text-xl font-serif font-bold text-brand-primary">Nicolas V.</span>
                    </div>

                    <div className="flex space-x-8 text-xs text-gray-500 uppercase tracking-widest font-medium">
                        <button className="hover:text-brand-secondary transition-colors">Mentions Légales</button>
                        <button className="hover:text-brand-secondary transition-colors">Confidentialité</button>
                        <button className="hover:text-brand-secondary transition-colors">Honoraires</button>
                    </div>

                    <p className="text-xs text-gray-400">
                        © {new Date().getFullYear()} Nicolas V. — Tous droits réservés.
                    </p>
                </div>
                <div className="mt-8 pt-8 border-t border-gray-200 text-[10px] text-gray-400 text-center max-w-4xl mx-auto leading-relaxed">
                    Nicolas V. est un cabinet indépendant de pédagogie financière. Les informations présentées sur ce site ne constituent pas un conseil en investissement, une offre de vente ou une sollicitation d'achat de produits financiers. Tout investissement comporte des risques, notamment de perte en capital. Les performances passées ne préjugent pas des performances futures.
                </div>
            </div>
        </footer>
    );
}
