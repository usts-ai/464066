import React from 'react';
import { motion } from 'framer-motion';
import { mockContacts } from '../../data/mockData';

const ActiveContacts: React.FC = () => {
  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600';
    if (score >= 60) return 'text-blue-600';
    if (score >= 40) return 'text-amber-600';
    return 'text-red-600';
  };

  const getScoreBg = (score: number) => {
    if (score >= 80) return 'bg-green-100';
    if (score >= 60) return 'bg-blue-100';
    if (score >= 40) return 'bg-amber-100';
    return 'bg-red-100';
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Prospect chaud':
        return 'bg-red-100 text-red-800';
      case 'Client':
        return 'bg-green-100 text-green-800';
      case 'Prospect froid':
        return 'bg-blue-100 text-blue-800';
      case 'Rendez-vous programmé':
        return 'bg-purple-100 text-purple-800';
      case 'À recontacter':
        return 'bg-amber-100 text-amber-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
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
      transition={{ duration: 0.5, delay: 0.5 }}
      className="bg-white p-5 rounded-2xl shadow-lg"
    >
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-bold text-gray-800">Contacts Actifs</h3>
        <div className="flex space-x-2">
          <button className="text-blue-600 text-sm font-medium hover:underline">
            Ajouter un contact
          </button>
          <span className="text-gray-300">|</span>
          <button className="text-blue-600 text-sm font-medium hover:underline">
            Voir tout
          </button>
        </div>
      </div>
      
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="space-y-3"
      >
        {mockContacts.map((contact) => (
          <motion.div
            key={contact.id}
            variants={item}
            whileHover={{ scale: 1.01 }}
            className="flex justify-between items-center p-3 hover:bg-gray-50 rounded-xl transition-all cursor-pointer border border-gray-100"
          >
            <div className="flex items-center">
              <div className="w-9 h-9 bg-blue-100 rounded-full flex items-center justify-center font-medium text-blue-700">
                {contact.name.charAt(0)}
              </div>
              <div className="ml-3">
                <h4 className="font-medium text-gray-800">{contact.name}</h4>
                <div className="flex items-center text-xs text-gray-500 mt-1">
                  <span>{contact.position}</span>
                  <span className="mx-1.5">•</span>
                  <span>{contact.company}</span>
                </div>
              </div>
            </div>
            <div className="flex flex-col items-end">
              <div className={`px-2.5 py-1 rounded-full text-xs ${getStatusColor(contact.status)}`}>
                {contact.status}
              </div>
              <div className="mt-1.5 flex items-center">
                <div className={`px-2 py-0.5 rounded-md text-xs font-medium ${getScoreBg(contact.score)} ${getScoreColor(contact.score)}`}>
                  Score: {contact.score}
                </div>
                <div className="ml-2 text-xs text-gray-500">
                  {new Date(contact.lastContact).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' })}
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  );
};

export default ActiveContacts;
