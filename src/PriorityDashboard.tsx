import { motion } from 'motion/react';
import { CheckCircle2, AlertCircle, Target, Shield, ArrowRight } from 'lucide-react';
import { AssessmentData, GOALS } from './constants';

interface PriorityDashboardProps {
  data: AssessmentData;
  onReset: () => void;
}

export default function PriorityDashboard({ data, onReset }: PriorityDashboardProps) {
  // Simple logic to determine priorities
  const priorities = [];
  
  if (data.goals.includes('budget') || data.monthlySavings < data.income * 0.1) {
    priorities.push({
      title: "Optimisation de la capacité d'épargne",
      desc: "Votre structure budgétaire actuelle peut être optimisée pour dégager plus de sérénité.",
      icon: Target,
      color: "text-blue-600",
      bg: "bg-blue-50"
    });
  }

  if (data.goals.includes('tax') && data.income > 40000) {
    priorities.push({
      title: "Efficacité Fiscale",
      desc: "Au vu de vos revenus, des leviers légaux (PER, Pinel, etc.) pourraient réduire votre pression fiscale.",
      icon: Shield,
      color: "text-amber-600",
      bg: "bg-amber-50"
    });
  }

  if (data.goals.includes('retirement') || data.age > 45) {
    priorities.push({
      title: "Préparation de la Retraite",
      desc: "Il est temps de structurer des revenus complémentaires pour votre futur.",
      icon: CheckCircle2,
      color: "text-emerald-600",
      bg: "bg-emerald-50"
    });
  }

  if (priorities.length === 0) {
    priorities.push({
      title: "Structuration Patrimoniale Globale",
      desc: "Une vision d'ensemble est nécessaire pour aligner vos actifs avec vos projets de vie.",
      icon: Target,
      color: "text-brand-secondary",
      bg: "bg-brand-accent"
    });
  }

  return (
    <div className="space-y-12">
      <div className="text-center max-w-2xl mx-auto">
        <h2 className="text-4xl font-serif text-brand-primary mb-4">Votre Synthèse Patrimoniale</h2>
        <p className="text-gray-600">
          Basé sur vos réponses, voici les axes prioritaires que nous pourrions approfondir ensemble.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-card p-6 rounded-sm">
          <p className="text-xs font-medium text-gray-400 uppercase tracking-widest mb-4">Profil</p>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-sm text-gray-500">Âge</span>
              <span className="text-sm font-semibold">{data.age} ans</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-gray-500">Horizon</span>
              <span className="text-sm font-semibold">{data.timeHorizon} ans</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-gray-500">Risque</span>
              <span className="text-sm font-semibold">{data.riskTolerance}/5</span>
            </div>
          </div>
        </div>

        <div className="md:col-span-2 glass-card p-6 rounded-sm">
          <p className="text-xs font-medium text-gray-400 uppercase tracking-widest mb-4">Objectifs Identifiés</p>
          <div className="flex flex-wrap gap-2">
            {data.goals.map(gId => {
              const goal = GOALS.find(g => g.id === gId);
              return (
                <span key={gId} className="px-3 py-1 bg-brand-accent text-brand-primary text-xs font-medium rounded-full border border-brand-secondary/20">
                  {goal?.label}
                </span>
              );
            })}
            {data.goals.length === 0 && <span className="text-sm text-gray-400 italic">Aucun objectif spécifique sélectionné</span>}
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-xl font-serif text-brand-primary border-l-4 border-brand-secondary pl-4">Nos Priorités d'Accompagnement</h3>
        <div className="grid grid-cols-1 gap-4">
          {priorities.map((p, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className={`flex items-start p-6 rounded-sm border border-gray-100 ${p.bg}`}
            >
              <p.icon className={`w-6 h-6 mr-4 mt-1 ${p.color}`} />
              <div>
                <h4 className="font-bold text-brand-primary">{p.title}</h4>
                <p className="text-gray-600 text-sm mt-1">{p.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="bg-brand-primary text-white p-8 rounded-sm flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="max-w-md">
          <h4 className="text-xl font-serif mb-2">Prêt à passer à l'action ?</h4>
          <p className="text-gray-300 text-sm">
            Cette synthèse est une première étape. Un échange de 30 minutes nous permettra de valider ces hypothèses et d'esquisser une stratégie concrète.
          </p>
        </div>
        <div className="flex space-x-4">
          <button onClick={onReset} className="text-sm text-gray-400 hover:text-white transition-colors">
            Refaire le bilan
          </button>
          <a href="#contact" className="px-6 py-3 bg-brand-secondary text-white font-medium rounded-sm hover:opacity-90 transition-all flex items-center">
            Prendre rendez-vous
            <ArrowRight className="w-4 h-4 ml-2" />
          </a>
        </div>
      </div>

      <div className="flex items-center justify-center p-4 bg-gray-50 rounded-sm text-xs text-gray-500 italic text-center">
        <AlertCircle className="w-4 h-4 mr-2 flex-shrink-0" />
        Attention : Cette synthèse est purement indicative et pédagogique. Elle ne constitue pas un conseil en investissement réglementé.
      </div>
    </div>
  );
}
