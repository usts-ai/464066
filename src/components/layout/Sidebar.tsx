import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiUsers, FiSettings, FiPieChart, FiGrid, FiCalendar, FiMessageSquare, FiDollarSign, FiStar, FiMenu, FiX } from 'react-icons/fi';

interface SidebarProps {
  isMobile: boolean;
  toggleSidebar: () => void;
  isSidebarOpen: boolean;
}

const Sidebar: React.FC<SidebarProps> = ({ isMobile, toggleSidebar, isSidebarOpen }) => {
  const [activeItem, setActiveItem] = useState('dashboard');

  const menuItems = [
    { id: 'dashboard', name: 'Tableau de bord', icon: <FiGrid size={20} /> },
    { id: 'contacts', name: 'Contacts', icon: <FiUsers size={20} /> },
    { id: 'opportunities', name: 'Opportunités', icon: <FiDollarSign size={20} /> },
    { id: 'calendar', name: 'Calendrier', icon: <FiCalendar size={20} /> },
    { id: 'messages', name: 'Messages', icon: <FiMessageSquare size={20} /> },
    { id: 'analytics', name: 'Analyses', icon: <FiPieChart size={20} /> },
    { id: 'settings', name: 'Paramètres', icon: <FiSettings size={20} /> },
  ];

  const containerVariants = {
    open: {
      width: isMobile ? '100%' : '250px',
      transition: { duration: 0.3, ease: 'easeInOut' }
    },
    closed: {
      width: isMobile ? '0' : '80px',
      transition: { duration: 0.3, ease: 'easeInOut' }
    }
  };

  const logoVariants = {
    open: { opacity: 1, x: 0, transition: { duration: 0.2, delay: 0.1 } },
    closed: { opacity: isMobile ? 0 : 1, x: isMobile ? -20 : 0, transition: { duration: 0.2 } }
  };

  const textVariants = {
    open: { opacity: 1, x: 0, display: 'block', transition: { duration: 0.2, delay: 0.2 } },
    closed: { 
      opacity: 0, 
      x: -20, 
      transitionEnd: { display: 'none' }, 
      transition: { duration: 0.2 } 
    }
  };

  return (
    <>
      {isMobile && !isSidebarOpen && (
        <div className="fixed top-4 left-4 z-50">
          <button
            onClick={toggleSidebar}
            className="bg-blue-700 text-white p-2 rounded-full shadow-lg hover:bg-blue-800 transition-all"
          >
            <FiMenu size={24} />
          </button>
        </div>
      )}

      <motion.div
        variants={containerVariants}
        initial={isMobile ? "closed" : "open"}
        animate={isSidebarOpen ? "open" : "closed"}
        className={`fixed left-0 top-0 h-full bg-gradient-to-b from-blue-900 to-blue-800 text-white shadow-xl z-40 overflow-hidden flex flex-col`}
      >
        <div className="flex items-center justify-between p-5">
          <div className="flex items-center">
            <motion.div variants={logoVariants} className="text-2xl font-bold">
              <FiStar className="inline-block mr-2" size={24} />
              <motion.span variants={textVariants}>SAS-CRM</motion.span>
            </motion.div>
          </div>
          {isMobile && (
            <button onClick={toggleSidebar} className="p-1 hover:bg-blue-700 rounded-full">
              <FiX size={24} />
            </button>
          )}
        </div>

        <div className="flex-1 mt-8 overflow-y-auto">
          {menuItems.map((item) => (
            <motion.div
              key={item.id}
              onClick={() => setActiveItem(item.id)}
              whileHover={{ x: isSidebarOpen ? 5 : 0, backgroundColor: 'rgba(59, 130, 246, 0.2)' }}
              whileTap={{ scale: 0.97 }}
              className={`flex items-center p-4 cursor-pointer transition-all ${
                activeItem === item.id ? 'bg-blue-700' : 'hover:bg-blue-700/30'
              } ${isSidebarOpen ? 'mx-3' : 'justify-center mx-1'} my-1 rounded-xl`}
            >
              <div className="text-white">{item.icon}</div>
              <motion.span
                variants={textVariants}
                className="ml-4 font-medium text-white"
              >
                {item.name}
              </motion.span>
            </motion.div>
          ))}
        </div>

        <div className="p-4">
          <motion.div
            variants={textVariants}
            className="bg-blue-700 p-3 rounded-xl text-center hover:bg-blue-600 transition cursor-pointer"
          >
            <span className="font-medium">Besoin d'aide ?</span>
          </motion.div>
        </div>
      </motion.div>
    </>
  );
};

export default Sidebar;
