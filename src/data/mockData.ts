// Données mockées pour notre dashboard CRM/SAS
import { v4 as uuidv4 } from 'uuid';

export interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  avatar: string;
  status: 'en ligne' | 'hors ligne' | 'occupé';
  lastActive: string;
}

export interface Contact {
  id: string;
  name: string;
  company: string;
  position: string;
  email: string;
  phone: string;
  status: string;
  lastContact: string;
  score: number;
}

export interface Opportunity {
  id: string;
  title: string;
  client: string;
  amount: number;
  probability: number;
  stage: string;
  createdAt: string;
  closingDate: string;
}

export interface Activity {
  id: string;
  type: string;
  description: string;
  date: string;
  user: string;
  contact?: string;
  opportunity?: string;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  date: string;
  read: boolean;
  type: 'info' | 'success' | 'warning' | 'error';
}

export interface Stats {
  newContacts: number;
  activeOpportunities: number;
  closedDeals: number;
  totalRevenue: number;
}

export interface MonthlyStats {
  month: string;
  newContacts: number;
  opportunities: number;
  closedDeals: number;
  revenue: number;
}

export const mockUsers: User[] = [
  {
    id: '1',
    name: 'Thomas Martin',
    email: 'thomas.martin@sas-crm.fr',
    role: 'Administrateur',
    avatar: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=150',
    status: 'en ligne',
    lastActive: 'Maintenant'
  },
  {
    id: '2',
    name: 'Sophie Dupont',
    email: 'sophie.dupont@sas-crm.fr',
    role: 'Commercial',
    avatar: 'https://images.pexels.com/photos/1065084/pexels-photo-1065084.jpeg?auto=compress&cs=tinysrgb&w=150',
    status: 'en ligne',
    lastActive: 'Maintenant'
  },
  {
    id: '3',
    name: 'Marc Lefebvre',
    email: 'marc.lefebvre@sas-crm.fr',
    role: 'Manager',
    avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=150',
    status: 'occupé',
    lastActive: 'Il y a 5 min'
  },
  {
    id: '4',
    name: 'Julie Moreau',
    email: 'julie.moreau@sas-crm.fr',
    role: 'Commercial',
    avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150',
    status: 'hors ligne',
    lastActive: 'Il y a 3 heures'
  },
  {
    id: '5',
    name: 'Antoine Bernard',
    email: 'antoine.bernard@sas-crm.fr',
    role: 'Support',
    avatar: 'https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=150',
    status: 'hors ligne',
    lastActive: 'Hier'
  }
];

export const mockContacts: Contact[] = [
  {
    id: '1',
    name: 'Alexandre Dubois',
    company: 'TechFusion SAS',
    position: 'Directeur Technique',
    email: 'a.dubois@techfusion.fr',
    phone: '06 12 34 56 78',
    status: 'Prospect chaud',
    lastContact: '2025-09-01',
    score: 85
  },
  {
    id: '2',
    name: 'Isabelle Laurent',
    company: 'Innovation Conseil',
    position: 'Directrice Marketing',
    email: 'i.laurent@innovation-conseil.fr',
    phone: '06 23 45 67 89',
    status: 'Client',
    lastContact: '2025-08-28',
    score: 92
  },
  {
    id: '3',
    name: 'François Mercier',
    company: 'DataSphere',
    position: 'PDG',
    email: 'f.mercier@datasphere.fr',
    phone: '06 34 56 78 90',
    status: 'Prospect froid',
    lastContact: '2025-07-15',
    score: 45
  },
  {
    id: '4',
    name: 'Nathalie Petit',
    company: 'GreenTech Solutions',
    position: 'Responsable Achats',
    email: 'n.petit@greentech.fr',
    phone: '06 45 67 89 01',
    status: 'Rendez-vous programmé',
    lastContact: '2025-09-02',
    score: 78
  },
  {
    id: '5',
    name: 'Pierre Lemoine',
    company: 'ConseilPro',
    position: 'Consultant Senior',
    email: 'p.lemoine@conseilpro.fr',
    phone: '06 56 78 90 12',
    status: 'À recontacter',
    lastContact: '2025-08-10',
    score: 63
  }
];

export const mockOpportunities: Opportunity[] = [
  {
    id: '1',
    title: 'Implémentation CRM Enterprise',
    client: 'TechFusion SAS',
    amount: 45000,
    probability: 75,
    stage: 'Proposition',
    createdAt: '2025-08-15',
    closingDate: '2025-10-30'
  },
  {
    id: '2',
    title: 'Consultation Stratégique',
    client: 'Innovation Conseil',
    amount: 15000,
    probability: 90,
    stage: 'Négociation',
    createdAt: '2025-08-20',
    closingDate: '2025-09-15'
  },
  {
    id: '3',
    title: 'Solution BI & Analytics',
    client: 'DataSphere',
    amount: 28000,
    probability: 40,
    stage: 'Qualification',
    createdAt: '2025-07-28',
    closingDate: '2025-11-15'
  },
  {
    id: '4',
    title: 'Migration SaaS',
    client: 'GreenTech Solutions',
    amount: 35000,
    probability: 60,
    stage: 'Démonstration',
    createdAt: '2025-09-01',
    closingDate: '2025-10-15'
  },
  {
    id: '5',
    title: 'Formation Équipe Vente',
    client: 'ConseilPro',
    amount: 8500,
    probability: 95,
    stage: 'Contrat Envoyé',
    createdAt: '2025-09-03',
    closingDate: '2025-09-20'
  }
];

export const mockActivities: Activity[] = [
  {
    id: '1',
    type: 'Appel',
    description: 'Discussion sur les besoins spécifiques pour le CRM',
    date: '2025-09-03T14:30:00',
    user: 'Sophie Dupont',
    contact: 'Alexandre Dubois'
  },
  {
    id: '2',
    type: 'Email',
    description: 'Envoi de la proposition commerciale révisée',
    date: '2025-09-03T11:15:00',
    user: 'Marc Lefebvre',
    contact: 'Isabelle Laurent',
    opportunity: 'Consultation Stratégique'
  },
  {
    id: '3',
    type: 'Réunion',
    description: 'Présentation de la solution BI aux décideurs',
    date: '2025-09-02T10:00:00',
    user: 'Thomas Martin',
    contact: 'François Mercier',
    opportunity: 'Solution BI & Analytics'
  },
  {
    id: '4',
    type: 'Tâche',
    description: 'Préparation des documents pour la démonstration',
    date: '2025-09-03T09:45:00',
    user: 'Julie Moreau',
    opportunity: 'Migration SaaS'
  },
  {
    id: '5',
    type: 'Note',
    description: 'Client intéressé par un module additionnel de formation',
    date: '2025-09-02T16:30:00',
    user: 'Sophie Dupont',
    contact: 'Pierre Lemoine',
    opportunity: 'Formation Équipe Vente'
  }
];

export const mockNotifications: Notification[] = [
  {
    id: '1',
    title: 'Nouvelle opportunité',
    message: 'TechFusion SAS a exprimé son intérêt pour notre solution CRM Enterprise',
    date: '2025-09-03T15:10:00',
    read: false,
    type: 'success'
  },
  {
    id: '2',
    title: 'Réunion à venir',
    message: 'Réunion avec DataSphere dans 30 minutes',
    date: '2025-09-03T09:30:00',
    read: true,
    type: 'info'
  },
  {
    id: '3',
    title: 'Contrat accepté',
    message: 'ConseilPro a accepté votre proposition pour la formation',
    date: '2025-09-02T16:45:00',
    read: false,
    type: 'success'
  },
  {
    id: '4',
    title: 'Tâche en retard',
    message: 'La préparation des documents pour GreenTech est en retard',
    date: '2025-09-01T14:20:00',
    read: false,
    type: 'warning'
  },
  {
    id: '5',
    title: 'Problème technique',
    message: 'Le module de reporting est temporairement indisponible',
    date: '2025-09-03T08:15:00',
    read: true,
    type: 'error'
  }
];

export const mockStats: Stats = {
  newContacts: 24,
  activeOpportunities: 18,
  closedDeals: 7,
  totalRevenue: 156500
};

export const mockMonthlyStats: MonthlyStats[] = [
  { month: 'Jan', newContacts: 12, opportunities: 8, closedDeals: 3, revenue: 48000 },
  { month: 'Fév', newContacts: 15, opportunities: 10, closedDeals: 4, revenue: 65000 },
  { month: 'Mar', newContacts: 18, opportunities: 12, closedDeals: 5, revenue: 72000 },
  { month: 'Avr', newContacts: 16, opportunities: 11, closedDeals: 3, revenue: 54000 },
  { month: 'Mai', newContacts: 14, opportunities: 9, closedDeals: 4, revenue: 63000 },
  { month: 'Juin', newContacts: 19, opportunities: 13, closedDeals: 6, revenue: 86000 },
  { month: 'Juil', newContacts: 22, opportunities: 15, closedDeals: 5, revenue: 78000 },
  { month: 'Août', newContacts: 20, opportunities: 14, closedDeals: 6, revenue: 92000 },
  { month: 'Sep', newContacts: 24, opportunities: 18, closedDeals: 7, revenue: 156500 },
  { month: 'Oct', newContacts: 0, opportunities: 0, closedDeals: 0, revenue: 0 },
  { month: 'Nov', newContacts: 0, opportunities: 0, closedDeals: 0, revenue: 0 },
  { month: 'Déc', newContacts: 0, opportunities: 0, closedDeals: 0, revenue: 0 }
];
