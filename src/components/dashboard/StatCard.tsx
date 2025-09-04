import React from 'react';
import { motion } from 'framer-motion';

interface StatCardProps {
  title: string;
  value: number | string;
  icon: React.ReactNode;
  change?: {
    value: number;
    positive: boolean;
  };
  bgColor: string;
  delay?: number;
}

const StatCard: React.FC<StatCardProps> = ({ 
  title, 
  value, 
  icon, 
  change, 
  bgColor,
  delay = 0 
}) => {
  const formatValue = (val: number | string): string => {
    if (typeof val === 'number' && val >= 1000) {
      return `${(val / 1000).toFixed(1)}k`;
    }
    return val.toString();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: delay * 0.1 }}
      className="rounded-2xl shadow-lg overflow-hidden relative group"
    >
      <div className={`h-full w-full absolute top-0 left-0 ${bgColor} opacity-10 group-hover:opacity-15 transition-opacity`}></div>
      <div className="p-5 relative">
        <div className="flex justify-between items-start">
          <div>
            <h3 className="text-sm font-medium text-gray-500 mb-1">{title}</h3>
            <div className="flex items-end">
              <span className="text-2xl font-bold">{formatValue(value)}</span>
              {change && (
                <div 
                  className={`ml-2 mb-1 flex items-center text-sm ${
                    change.positive ? 'text-green-600' : 'text-red-600'
                  }`}
                >
                  <span className="mr-1">
                    {change.positive ? '↑' : '↓'}
                  </span>
                  {change.value}%
                </div>
              )}
            </div>
          </div>
          <div className={`p-3 rounded-xl ${bgColor} bg-opacity-20`}>
            {icon}
          </div>
        </div>
        <div className="mt-4 flex items-center justify-between">
          <div className="h-1.5 w-full bg-gray-200 rounded-full overflow-hidden">
            <motion.div
              className={`h-full ${bgColor}`}
              initial={{ width: 0 }}
              animate={{ width: '75%' }}
              transition={{ duration: 1, delay: delay * 0.1 + 0.3 }}
            ></motion.div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default StatCard;
