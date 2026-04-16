import React from 'react';
import { Mail, MapPin, Phone } from 'lucide-react';

export default function ContactSection() {
    return (
        <section id="contact" className="py-24 bg-white">
            <div className="max-w-7xl mx-auto px-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                    <div>
                        <h2 className="text-4xl font-serif text-brand-primary mb-6">Commençons à construire votre avenir</h2>
                        <p className="text-lg text-gray-600 mb-10">
                            Un premier échange de 30 minutes, gratuit et sans engagement, pour faire connaissance et identifier vos besoins prioritaires.
                        </p>

                        <div className="space-y-6">
                            {[
                                { icon: Phone, text: '+33 (0)1 23 45 67 89' },
                                { icon: Mail, text: 'contact@nicolas-v.fr' },
                                { icon: MapPin, text: 'Paris & Île-de-France (et visioconférence)' },
                            ].map(({ icon: Icon, text }, i) => (
                                <div key={i} className="flex items-center">
                                    <div className="w-10 h-10 bg-brand-accent rounded-sm flex items-center justify-center mr-4">
                                        <Icon className="w-5 h-5 text-brand-secondary" />
                                    </div>
                                    <span className="text-gray-700 font-medium">{text}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="bg-gray-50 p-8 md:p-12 rounded-sm border border-gray-100">
                        <form className="space-y-6" aria-label="Formulaire de contact">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label htmlFor="contact-name" className="block text-sm font-medium text-gray-700 mb-2">Nom &amp; Prénom</label>
                                    <input id="contact-name" type="text" className="w-full p-3 border border-gray-200 rounded-sm focus:ring-2 focus:ring-brand-secondary outline-none" placeholder="Jean Dupont" />
                                </div>
                                <div>
                                    <label htmlFor="contact-email" className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                                    <input id="contact-email" type="email" className="w-full p-3 border border-gray-200 rounded-sm focus:ring-2 focus:ring-brand-secondary outline-none" placeholder="jean@exemple.fr" />
                                </div>
                            </div>
                            <div>
                                <label htmlFor="contact-phone" className="block text-sm font-medium text-gray-700 mb-2">Téléphone</label>
                                <input id="contact-phone" type="tel" className="w-full p-3 border border-gray-200 rounded-sm focus:ring-2 focus:ring-brand-secondary outline-none" placeholder="06 00 00 00 00" />
                            </div>
                            <div>
                                <label htmlFor="contact-message" className="block text-sm font-medium text-gray-700 mb-2">Votre message (optionnel)</label>
                                <textarea id="contact-message" rows={4} className="w-full p-3 border border-gray-200 rounded-sm focus:ring-2 focus:ring-brand-secondary outline-none" placeholder="Comment puis-je vous aider ?" />
                            </div>
                            <button type="submit" className="w-full btn-primary py-4">
                                Demander à être rappelé
                            </button>
                            <p className="text-[10px] text-gray-400 text-center">
                                En envoyant ce formulaire, vous acceptez que vos données soient traitées pour la gestion de votre demande. Aucun spam, promis.
                            </p>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
}
