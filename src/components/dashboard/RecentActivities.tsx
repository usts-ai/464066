import React from 'react';
import { motion } from 'framer-motion';
import { FiPhone, FiMail, FiUsers, FiClipboard, FiFileText } from 'react-icons/fi';
import { mockActivities } from '../../data/mockData';

const RecentActivities: React.FC = () => {
  // Fonction pour afficher la date au format relatif (il y a X heures)
  const getRelativeTime = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInMinutes = Math.round((now.getTime() - date.getTime()) / (1000 * 60));
    
    if (diffInMinutes < 60) {
      return `Il y a ${diffInMinutes} min`;
    } else if (diffInMinutes < 1440) {
      return `Il y a ${Math.round(diffInMinutes / 60)} h`;
    } else {
      return `Il y a ${Math.round(diffInMinutes / 1440)} j`;
    }
  };

  // Fonction pour obtenir l'icône appropriée en fonction du type d'activité
  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'Appel':
        return <FiPhone className="text-blue-500" size={18} />;
      case 'Email':
        return <FiMail className="text-green-500" size={18} />;
      case 'Réunion':
        return <FiUsers className="text-purple-500" size={18} />;
      case 'Tâche':
        return <FiClipboard className="text-amber-500" size={18} />;
      case 'Note':
        return <FiFileText className="text-gray-500" size={18} />;
      default:
        return <FiFileText className="text-gray-500" size={18} />;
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
      transition={{ duration: 0.5, delay: 0.3 }}
      className="bg-white p-5 rounded-2xl shadow-lg"
    >
      <h3 className="text-lg font-bold text-gray-800 mb-4">Activités Récentes</h3>
      
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="space-y-4"
      >
        {mockActivities.map((activity) => (
          <motion.div
            key={activity.id}
            variants={item}
            className="flex items-start p-3 hover:bg-gray-50 rounded-xl transition-all"
          >
            <div className="bg-gray-100 p-2 rounded-lg mr-4">
              {getActivityIcon(activity.type)}
            </div>
            <div className="flex-1">
              <div className="flex justify-between items-start">
                <h4 className="font-medium text-gray-800">{activity.type}</h4>
                <span className="text-xs text-gray-500">{getRelativeTime(activity.date)}</span>
              </div>
              <p className="text-gray-600 text-sm mt-1">{activity.description}</p>
              <div className="mt-2 flex items-center">
                <span className="text-xs font-medium text-blue-600">
                  {activity.user}
                  {activity.contact && <> • {activity.contact}</>}
                </span>
                {activity.opportunity && (
                  <span className="ml-2 px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded-full">
                    {activity.opportunity}
                  </span>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>

      <div className="mt-4 text-center">
        <button className="text-blue-600 font-medium hover:underline text-sm">
          Voir toutes les activités
        </button>
      </div>
    </motion.div>
  );
};

export default RecentActivities;
