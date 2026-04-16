import { 
  TrendingUp, 
  ShieldCheck, 
  Users, 
  Target, 
  PiggyBank, 
  Briefcase, 
  Home, 
  GraduationCap, 
  Heart, 
  Clock, 
  ArrowRight,
  CheckCircle2,
  Phone,
  Mail,
  MapPin,
  Menu,
  X
} from 'lucide-react';

export type GoalType = 'residence' | 'education' | 'tax' | 'retirement' | 'inheritance' | 'budget';

export interface AssessmentData {
  familyStatus: string;
  age: number;
  income: number;
  monthlySavings: number;
  existingWealth: number;
  riskTolerance: number; // 1-5
  timeHorizon: number; // years
  goals: GoalType[];
}

export const GOALS = [
  { id: 'residence', label: 'Résidence Principale', icon: Home, description: 'Acquérir ou améliorer votre foyer.' },
  { id: 'education', label: 'Études des Enfants', icon: GraduationCap, description: 'Anticiper le financement de leur avenir.' },
  { id: 'tax', label: 'Réduction d\'Impôt', icon: ShieldCheck, description: 'Optimiser votre fiscalité légalement.' },
  { id: 'retirement', label: 'Préparation Retraite', icon: Clock, description: 'Maintenir votre niveau de vie futur.' },
  { id: 'inheritance', label: 'Transmission', icon: Heart, description: 'Organiser votre succession sereinement.' },
  { id: 'budget', label: 'Stratégie Budgétaire', icon: PiggyBank, description: 'Mieux structurer vos flux mensuels.' },
] as const;

export const SOLUTIONS = [
  {
    title: 'SCPI',
    subtitle: 'Pierre-Papier',
    description: 'Investir dans l\'immobilier tertiaire ou résidentiel sans contrainte de gestion, pour percevoir des revenus potentiels.',
    benefits: ['Accessibilité', 'Mutualisation des risques', 'Gestion déléguée']
  },
  {
    title: 'Assurance-Vie',
    subtitle: 'Le couteau suisse',
    description: 'Un cadre fiscal privilégié pour valoriser un capital sur le long terme et organiser une transmission optimisée.',
    benefits: ['Disponibilité', 'Fiscalité avantageuse', 'Transmission hors succession']
  },
  {
    title: 'PER',
    subtitle: 'Plan Épargne Retraite',
    description: 'Préparer sa retraite tout en réduisant son impôt sur le revenu dès aujourd\'hui.',
    benefits: ['Déductibilité fiscale', 'Sortie en capital ou rente', 'Gestion pilotée']
  },
  {
    title: 'Conseil Budgétaire',
    subtitle: 'La base solide',
    description: 'Analyse fine de vos flux pour dégager une capacité d\'épargne et structurer vos projets de vie.',
    benefits: ['Clarté', 'Sérénité', 'Efficacité']
  }
];
