import React from 'react';
import { ChevronRight } from 'lucide-react';
import { AssessmentData } from '../constants';
import AssessmentForm from '../AssessmentForm';
import PriorityDashboard from '../PriorityDashboard';

interface BilanSectionProps {
    assessmentData: AssessmentData | null;
    onComplete: (data: AssessmentData) => void;
    onReset: () => void;
}

export default function BilanSection({ assessmentData, onComplete, onReset }: BilanSectionProps) {
    return (
        <section id="bilan" className="py-24 bg-brand-accent/30">
            <div className="max-w-7xl mx-auto px-6">
                {!assessmentData ? (
                    <div className="grid grid-cols-1 lg:grid-cols-5 gap-16 items-start">
                        <div className="lg:col-span-2">
                            <h2 className="text-4xl font-serif text-brand-primary mb-6">Votre Bilan de Situation</h2>
                            <p className="text-lg text-gray-600 mb-8">
                                Prenez 2 minutes pour qualifier votre situation. Ce questionnaire intelligent me permet de comprendre vos enjeux avant notre premier échange.
                            </p>
                            <ul className="space-y-4">
                                {[
                                    'Analyse de votre structure familiale',
                                    "Évaluation de votre capacité d'épargne",
                                    'Hiérarchisation de vos objectifs de vie',
                                    'Définition de votre profil de risque',
                                ].map((item, i) => (
                                    <li key={i} className="flex items-center text-gray-700">
                                        <ChevronRight className="w-5 h-5 text-brand-secondary mr-2" />
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="lg:col-span-3">
                            <AssessmentForm onComplete={onComplete} />
                        </div>
                    </div>
                ) : (
                    <PriorityDashboard data={assessmentData} onReset={onReset} />
                )}
            </div>
        </section>
    );
}
