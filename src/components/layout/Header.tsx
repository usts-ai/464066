import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiBell, FiSearch, FiChevronDown } from 'react-icons/fi';
import { mockNotifications, mockUsers } from '../../data/mockData';

const Header: React.FC = () => {
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const currentUser = mockUsers[0]; // On utilise le premier utilisateur comme utilisateur connecté
  const unreadNotifications = mockNotifications.filter(notif => !notif.read);

  const toggleNotifications = () => {
    setShowNotifications(!showNotifications);
    if (showProfile) setShowProfile(false);
  };

  const toggleProfile = () => {
    setShowProfile(!showProfile);
    if (showNotifications) setShowNotifications(false);
  };

  return (
    <header className="bg-white shadow-sm border-b border-gray-200 px-4 py-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center w-1/2">
          <div className="relative w-full max-w-lg">
            <input
              type="text"
              placeholder="Rechercher..."
              className="pl-10 pr-4 py-2 w-full rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-600 focus:border-blue-600 outline-none transition-all"
            />
            <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
          </div>
        </div>

        <div className="flex items-center space-x-4">
          <motion.div 
            className="relative"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <button 
              onClick={toggleNotifications}
              className="p-2 rounded-full hover:bg-gray-100 transition relative"
              aria-label="Notifications"
            >
              <FiBell size={22} />
              {unreadNotifications.length > 0 && (
                <span className="absolute top-1 right-1 bg-red-500 text-white text-xs w-4 h-4 flex items-center justify-center rounded-full">
                  {unreadNotifications.length}
                </span>
              )}
            </button>

            <AnimatePresence>
              {showNotifications && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="absolute right-0 mt-2 w-80 bg-white rounded-xl shadow-lg border border-gray-200 z-50 max-h-96 overflow-y-auto"
                  style={{ transformOrigin: 'top right' }}
                >
                  <div className="p-3 border-b border-gray-200">
                    <div className="flex items-center justify-between">
                      <h3 className="font-semibold">Notifications</h3>
                      <span className="text-blue-600 text-sm cursor-pointer hover:underline">Marquer tout comme lu</span>
                    </div>
                  </div>
                  <div>
                    {mockNotifications.map((notification) => (
                      <div 
                        key={notification.id} 
                        className={`p-3 border-b border-gray-100 hover:bg-blue-50 transition cursor-pointer ${!notification.read ? 'bg-blue-50/50' : ''}`}
                      >
                        <div className="flex items-start">
                          <div className={`w-2 h-2 rounded-full mt-2 mr-3 ${
                            notification.type === 'success' ? 'bg-green-500' :
                            notification.type === 'warning' ? 'bg-yellow-500' :
                            notification.type === 'error' ? 'bg-red-500' : 'bg-blue-500'
                          }`}></div>
                          <div className="flex-1">
                            <h4 className="font-medium text-sm">{notification.title}</h4>
                            <p className="text-gray-600 text-sm mt-1">{notification.message}</p>
                            <p className="text-gray-400 text-xs mt-1">
                              {new Date(notification.date).toLocaleTimeString('fr-FR', { 
                                hour: '2-digit', 
                                minute: '2-digit',
                                day: 'numeric',
                                month: 'short'
                              })}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="p-2 text-center">
                    <button className="text-blue-600 text-sm font-medium hover:underline">
                      Voir toutes les notifications
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          <motion.div 
            className="relative"
            whileHover={{ scale: 1.02 }}
          >
            <button 
              onClick={toggleProfile}
              className="flex items-center space-x-2 p-1 rounded-full hover:bg-gray-100 transition"
              aria-label="Profile menu"
            >
              <img 
                src={currentUser.avatar} 
                alt={currentUser.name}
                className="w-9 h-9 rounded-full object-cover border-2 border-blue-600"
              />
              <div className="hidden md:block text-left">
                <div className="font-medium">{currentUser.name}</div>
                <div className="text-xs text-gray-500">{currentUser.role}</div>
              </div>
              <FiChevronDown size={16} className="text-gray-500 hidden md:block" />
            </button>

            <AnimatePresence>
              {showProfile && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="absolute right-0 mt-2 w-60 bg-white rounded-xl shadow-lg border border-gray-200 z-50"
                  style={{ transformOrigin: 'top right' }}
                >
                  <div className="p-4 border-b border-gray-200">
                    <div className="font-medium">{currentUser.name}</div>
                    <div className="text-sm text-gray-600">{currentUser.email}</div>
                  </div>
                  <div className="p-2">
                    <a href="#profile" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-lg transition">
                      Votre Profil
                    </a>
                    <a href="#settings" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-lg transition">
                      Paramètres
                    </a>
                    <a href="#help" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-lg transition">
                      Centre d'aide
                    </a>
                  </div>
                  <div className="p-2 border-t border-gray-200">
                    <a href="#logout" className="block px-4 py-2 text-sm text-red-600 hover:bg-red-50 rounded-lg transition">
                      Déconnexion
                    </a>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </header>
  );
};

export default Header;
