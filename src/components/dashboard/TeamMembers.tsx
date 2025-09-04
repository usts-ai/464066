import React from 'react';
import { motion } from 'framer-motion';
import { mockUsers } from '../../data/mockData';

const TeamMembers: React.FC = () => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'en ligne':
        return 'bg-green-500';
      case 'occupé':
        return 'bg-amber-500';
      case 'hors ligne':
        return 'bg-gray-400';
      default:
        return 'bg-gray-400';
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
      transition={{ duration: 0.5, delay: 0.6 }}
      className="bg-white p-5 rounded-2xl shadow-lg"
    >
      <h3 className="text-lg font-bold text-gray-800 mb-4">Équipe</h3>
      
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="space-y-3"
      >
        {mockUsers.map((user) => (
          <motion.div
            key={user.id}
            variants={item}
            whileHover={{ scale: 1.01 }}
            className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-xl transition-all cursor-pointer"
          >
            <div className="flex items-center">
              <div className="relative">
                <img 
                  src={user.avatar} 
                  alt={user.name} 
                  className="w-10 h-10 rounded-full object-cover"
                />
                <span className={`absolute bottom-0 right-0 w-3 h-3 ${getStatusColor(user.status)} border-2 border-white rounded-full`}></span>
              </div>
              <div className="ml-3">
                <h4 className="font-medium text-gray-800">{user.name}</h4>
                <p className="text-xs text-gray-500">{user.role}</p>
              </div>
            </div>
            <div className="text-xs text-gray-500">
              {user.status === 'en ligne' ? 'En ligne' : (
                user.status === 'occupé' ? 'Occupé' : user.lastActive
              )}
            </div>
          </motion.div>
        ))}
      </motion.div>
      
      <div className="mt-4 text-center">
        <button className="mt-2 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-4 py-2 rounded-xl font-medium transition-all text-sm">
          Démarrer une discussion d'équipe
        </button>
      </div>
    </motion.div>
  );
};

export default TeamMembers;
