import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, ArrowLeft, CheckCircle2 } from 'lucide-react';
import { AssessmentData, GOALS, GoalType } from './constants';

interface AssessmentFormProps {
  onComplete: (data: AssessmentData) => void;
}

export default function AssessmentForm({ onComplete }: AssessmentFormProps) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<AssessmentData>({
    familyStatus: 'Célibataire',
    age: 35,
    income: 45000,
    monthlySavings: 500,
    existingWealth: 20000,
    riskTolerance: 3,
    timeHorizon: 10,
    goals: []
  });

  const totalSteps = 4;

  const nextStep = () => setStep(s => Math.min(s + 1, totalSteps));
  const prevStep = () => setStep(s => Math.max(s - 1, 1));

  const toggleGoal = (goalId: GoalType) => {
    setFormData(prev => ({
      ...prev,
      goals: prev.goals.includes(goalId)
        ? prev.goals.filter(g => g !== goalId)
        : [...prev.goals, goalId]
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onComplete(formData);
  };

  return (
    <div className="max-w-3xl mx-auto bg-white p-8 md:p-12 shadow-xl border border-gray-100 rounded-sm">
      <div className="mb-8">
        <div className="flex justify-between items-center mb-4">
          <span className="text-sm font-medium text-brand-secondary uppercase tracking-wider">Étape {step} sur {totalSteps}</span>
          <div className="h-1 w-32 bg-gray-100 rounded-full overflow-hidden">
            <div 
              className="h-full bg-brand-secondary transition-all duration-500" 
              style={{ width: `${(step / totalSteps) * 100}%` }}
            />
          </div>
        </div>
        <h2 className="text-3xl font-serif text-brand-primary">
          {step === 1 && "Votre situation actuelle"}
          {step === 2 && "Vos capacités financières"}
          {step === 3 && "Vos objectifs de vie"}
          {step === 4 && "Votre profil d'investisseur"}
        </h2>
      </div>

      <form onSubmit={handleSubmit}>
        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Situation familiale</label>
                <select 
                  className="w-full p-3 border border-gray-200 rounded-sm focus:ring-2 focus:ring-brand-secondary focus:border-transparent outline-none"
                  value={formData.familyStatus}
                  onChange={e => setFormData({...formData, familyStatus: e.target.value})}
                >
                  <option>Célibataire</option>
                  <option>Marié(e) / Pacsé(e)</option>
                  <option>En concubinage</option>
                  <option>Divorcé(e) / Veuf(ve)</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Votre âge ({formData.age} ans)</label>
                <input 
                  type="range" min="18" max="90" 
                  className="w-full accent-brand-secondary"
                  value={formData.age}
                  onChange={e => setFormData({...formData, age: parseInt(e.target.value)})}
                />
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Revenus annuels nets (foyer)</label>
                <div className="relative">
                  <input 
                    type="number" 
                    className="w-full p-3 pl-10 border border-gray-200 rounded-sm focus:ring-2 focus:ring-brand-secondary outline-none"
                    value={formData.income}
                    onChange={e => setFormData({...formData, income: parseInt(e.target.value)})}
                  />
                  <span className="absolute left-4 top-3.5 text-gray-400">€</span>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Capacité d'épargne mensuelle</label>
                <div className="relative">
                  <input 
                    type="number" 
                    className="w-full p-3 pl-10 border border-gray-200 rounded-sm focus:ring-2 focus:ring-brand-secondary outline-none"
                    value={formData.monthlySavings}
                    onChange={e => setFormData({...formData, monthlySavings: parseInt(e.target.value)})}
                  />
                  <span className="absolute left-4 top-3.5 text-gray-400">€</span>
                </div>
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-4"
            >
              {GOALS.map((goal) => (
                <button
                  key={goal.id}
                  type="button"
                  onClick={() => toggleGoal(goal.id as GoalType)}
                  className={`p-4 text-left border rounded-sm transition-all flex items-start space-x-3 ${
                    formData.goals.includes(goal.id as GoalType)
                      ? 'border-brand-secondary bg-brand-accent ring-1 ring-brand-secondary'
                      : 'border-gray-200 hover:border-brand-secondary'
                  }`}
                >
                  <goal.icon className={`w-6 h-6 mt-1 flex-shrink-0 ${formData.goals.includes(goal.id as GoalType) ? 'text-brand-secondary' : 'text-gray-400'}`} />
                  <div>
                    <p className="font-medium text-brand-primary">{goal.label}</p>
                    <p className="text-xs text-gray-500 mt-1 leading-relaxed">{goal.description}</p>
                  </div>
                </button>
              ))}
            </motion.div>
          )}

          {step === 4 && (
            <motion.div
              key="step4"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-8"
            >
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-4">Tolérance au risque (1: Prudent, 5: Dynamique)</label>
                <div className="flex justify-between items-center space-x-2">
                  {[1, 2, 3, 4, 5].map(val => (
                    <button
                      key={val}
                      type="button"
                      onClick={() => setFormData({...formData, riskTolerance: val})}
                      className={`w-12 h-12 rounded-full flex items-center justify-center font-medium transition-all ${
                        formData.riskTolerance === val
                          ? 'bg-brand-primary text-white scale-110'
                          : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
                      }`}
                    >
                      {val}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Horizon de temps ({formData.timeHorizon} ans)</label>
                <input 
                  type="range" min="1" max="40" 
                  className="w-full accent-brand-secondary"
                  value={formData.timeHorizon}
                  onChange={e => setFormData({...formData, timeHorizon: parseInt(e.target.value)})}
                />
                <div className="flex justify-between text-xs text-gray-400 mt-1">
                  <span>Court terme</span>
                  <span>Long terme</span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="mt-12 flex justify-between items-center border-t border-gray-100 pt-8">
          {step > 1 ? (
            <button
              type="button"
              onClick={prevStep}
              className="flex items-center text-gray-500 hover:text-brand-primary transition-colors"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Retour
            </button>
          ) : <div />}

          {step < totalSteps ? (
            <button
              type="button"
              onClick={nextStep}
              className="btn-primary flex items-center"
            >
              Continuer
              <ArrowRight className="w-4 h-4 ml-2" />
            </button>
          ) : (
            <button
              type="submit"
              className="btn-primary flex items-center bg-brand-secondary hover:opacity-90"
            >
              Voir ma synthèse
              <CheckCircle2 className="w-4 h-4 ml-2" />
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
