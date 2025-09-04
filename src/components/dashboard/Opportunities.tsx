import React from 'react';
import { motion } from 'framer-motion';
import { mockOpportunities } from '../../data/mockData';

const Opportunities: React.FC = () => {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency: 'EUR',
      maximumFractionDigits: 0
    }).format(amount);
  };

  const getStageColor = (stage: string) => {
    switch (stage) {
      case 'Qualification':
        return 'bg-indigo-100 text-indigo-800';
      case 'Démonstration':
        return 'bg-blue-100 text-blue-800';
      case 'Proposition':
        return 'bg-amber-100 text-amber-800';
      case 'Négociation':
        return 'bg-orange-100 text-orange-800';
      case 'Contrat Envoyé':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getProgressColor = (probability: number) => {
    if (probability >= 75) return 'bg-green-500';
    if (probability >= 50) return 'bg-blue-500';
    if (probability >= 25) return 'bg-amber-500';
    return 'bg-red-500';
  };

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 10 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.4 }}
      className="bg-white p-5 rounded-2xl shadow-lg"
    >
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-bold text-gray-800">Opportunités en Cours</h3>
        <button className="text-blue-600 text-sm font-medium hover:underline">
          Voir tout
        </button>
      </div>
      
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="space-y-4"
      >
        {mockOpportunities.map((opportunity) => (
          <motion.div
            key={opportunity.id}
            variants={item}
            whileHover={{ scale: 1.01 }}
            className="border border-gray-200 p-4 rounded-xl hover:shadow-md transition-all"
          >
            <div className="flex justify-between items-start">
              <div>
                <h4 className="font-medium text-gray-800">{opportunity.title}</h4>
                <p className="text-gray-500 text-sm">{opportunity.client}</p>
              </div>
              <span className="font-bold text-gray-800">{formatCurrency(opportunity.amount)}</span>
            </div>
            
            <div className="mt-3 flex items-center justify-between">
              <div>
                <span className={`px-3 py-1 rounded-full text-xs ${getStageColor(opportunity.stage)}`}>
                  {opportunity.stage}
                </span>
              </div>
              <div className="text-gray-500 text-xs">
                Échéance: {new Date(opportunity.closingDate).toLocaleDateString('fr-FR')}
              </div>
            </div>
            
            <div className="mt-3">
              <div className="flex justify-between text-xs mb-1">
                <span>Probabilité</span>
                <span className="font-medium">{opportunity.probability}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-1.5">
                <motion.div 
                  className={`h-1.5 rounded-full ${getProgressColor(opportunity.probability)}`}
                  initial={{ width: 0 }}
                  animate={{ width: `${opportunity.probability}%` }}
                  transition={{ duration: 0.8, delay: 0.5 }}
                />
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  );
};

export default Opportunities;
