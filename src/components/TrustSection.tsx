import React from 'react';
import { Quote, ShieldCheck, Target, TrendingUp, Users } from 'lucide-react';

export default function TrustSection() {
    return (
        <section id="confiance" className="py-24 bg-brand-primary text-white overflow-hidden relative">
            <div className="absolute top-0 right-0 opacity-10 -mr-20 -mt-20">
                <TrendingUp size={400} />
            </div>

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <div>
                        <h2 className="text-4xl font-serif mb-8">
                            Pourquoi faire confiance à <span className="text-brand-secondary">Nicolas V.</span> ?
                        </h2>
                        <div className="space-y-8">
                            {[
                                {
                                    icon: ShieldCheck,
                                    title: 'Indépendance Totale',
                                    text: "En tant que cabinet indépendant, je ne suis lié à aucune banque. Mon seul intérêt est l'atteinte de vos objectifs patrimoniaux.",
                                },
                                {
                                    icon: Users,
                                    title: 'Approche Humaine',
                                    text: "La finance est souvent perçue comme froide. Mon approche remet l'humain et vos projets de vie au centre de la discussion.",
                                },
                                {
                                    icon: Target,
                                    title: 'Pédagogie Avant Tout',
                                    text: 'Je prends le temps de vous expliquer chaque mécanisme. Un client qui comprend est un client serein et engagé dans sa stratégie.',
                                },
                            ].map(({ icon: Icon, title, text }, i) => (
                                <div key={i} className="flex items-start">
                                    <div className="w-12 h-12 bg-white/10 rounded-sm flex items-center justify-center mr-6 flex-shrink-0">
                                        <Icon className="text-brand-secondary" />
                                    </div>
                                    <div>
                                        <h4 className="text-xl font-serif mb-2">{title}</h4>
                                        <p className="text-gray-400 leading-relaxed">{text}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="bg-white/5 p-10 rounded-sm backdrop-blur-sm border border-white/10">
                        <Quote className="w-12 h-12 text-brand-secondary mb-6 opacity-50" />
                        <p className="text-2xl font-serif italic leading-relaxed mb-8">
                            "Mon rôle n'est pas de vous vendre un produit, mais de vous donner les clés de compréhension pour que vous puissiez décider de votre avenir financier en toute conscience."
                        </p>
                        <div className="flex items-center">
                            <img
                                src="/nicolas_v_profile.jpg"
                                alt="Nicolas V."
                                className="w-14 h-14 rounded-full object-cover mr-4 border-2 border-brand-secondary"
                            />
                            <div>
                                <p className="font-bold">Nicolas V.</p>
                                <p className="text-xs text-gray-400 uppercase tracking-widest">Fondateur &amp; Pédagogue Financier</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
