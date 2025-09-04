import React from 'react';
import { motion } from 'framer-motion';
import { FiUsers, FiDollarSign, FiCheckSquare, FiTrendingUp } from 'react-icons/fi';
import Layout from '../components/layout/Layout';
import StatCard from '../components/dashboard/StatCard';
import PerformanceChart from '../components/charts/PerformanceChart';
import RecentActivities from '../components/dashboard/RecentActivities';
import Opportunities from '../components/dashboard/Opportunities';
import ActiveContacts from '../components/dashboard/ActiveContacts';
import TeamMembers from '../components/dashboard/TeamMembers';
import { mockStats } from '../data/mockData';

const Dashboard: React.FC = () => {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency: 'EUR',
      maximumFractionDigits: 0
    }).format(amount);
  };

  return (
    <Layout>
      <div className="mb-6">
        <motion.h1 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-2xl font-bold text-gray-800"
        >
          Tableau de Bord SAS-CRM
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-gray-600"
        >
          Bienvenue, Thomas. Voici un aperçu de votre activité commerciale.
        </motion.p>
      </div>

      {/* Statistiques principales */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
        <StatCard 
          title="Nouveaux Contacts" 
          value={mockStats.newContacts} 
          icon={<FiUsers size={20} className="text-blue-600" />} 
          change={{ value: 12, positive: true }}
          bgColor="bg-blue-600"
          delay={1}
        />
        <StatCard 
          title="Opportunités Actives" 
          value={mockStats.activeOpportunities} 
          icon={<FiDollarSign size={20} className="text-green-600" />} 
          change={{ value: 5, positive: true }}
          bgColor="bg-green-600"
          delay={2}
        />
        <StatCard 
          title="Affaires Conclues" 
          value={mockStats.closedDeals} 
          icon={<FiCheckSquare size={20} className="text-purple-600" />} 
          change={{ value: 2, positive: true }}
          bgColor="bg-purple-600"
          delay={3}
        />
        <StatCard 
          title="Chiffre d'Affaires" 
          value={formatCurrency(mockStats.totalRevenue)} 
          icon={<FiTrendingUp size={20} className="text-amber-600" />} 
          change={{ value: 8, positive: true }}
          bgColor="bg-amber-600"
          delay={4}
        />
      </div>

      {/* Graphique de performance */}
      <div className="mb-6">
        <PerformanceChart />
      </div>

      {/* Contenus principaux (activités récentes, opportunités, etc.) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <div className="space-y-6">
            <RecentActivities />
            <Opportunities />
          </div>
        </div>
        <div className="space-y-6">
          <ActiveContacts />
          <TeamMembers />
        </div>
      </div>
    </Layout>
  );
};

export default Dashboard;
