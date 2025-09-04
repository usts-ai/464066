import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend
} from 'recharts';
import { mockMonthlyStats } from '../../data/mockData';

const PerformanceChart: React.FC = () => {
  const [activeMetric, setActiveMetric] = useState<string>('revenue');
  
  const metrics = [
    { id: 'newContacts', name: 'Nouveaux Contacts', color: '#3B82F6' },
    { id: 'opportunities', name: 'Opportunités', color: '#10B981' },
    { id: 'closedDeals', name: 'Affaires Conclues', color: '#F59E0B' },
    { id: 'revenue', name: 'Chiffre d\'affaires', color: '#8B5CF6' }
  ];

  const formatYAxis = (value: number) => {
    if (activeMetric === 'revenue') {
      if (value >= 1000) {
        return `${value / 1000}k€`;
      }
      return `${value}€`;
    }
    return value;
  };

  const formatTooltipValue = (value: number) => {
    if (activeMetric === 'revenue') {
      return `${value.toLocaleString('fr-FR')} €`;
    }
    return value;
  };

  const currentMetric = metrics.find(m => m.id === activeMetric) || metrics[0];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="bg-white p-5 rounded-2xl shadow-lg"
    >
      <div className="flex justify-between items-center mb-6 flex-wrap">
        <h3 className="text-lg font-bold text-gray-800">Performance Mensuelle</h3>
        <div className="flex space-x-1 mt-2 sm:mt-0 overflow-x-auto pb-2 flex-wrap gap-1 justify-end">
          {metrics.map((metric) => (
            <motion.button
              key={metric.id}
              onClick={() => setActiveMetric(metric.id)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-3 py-2 rounded-xl text-sm font-medium transition-all ${
                activeMetric === metric.id
                  ? `bg-${metric.color.replace('#', '')} text-white`
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
              style={{ 
                backgroundColor: activeMetric === metric.id ? metric.color : undefined 
              }}
            >
              {metric.name}
            </motion.button>
          ))}
        </div>
      </div>

      <div className="h-72">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={mockMonthlyStats}
            margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="month" stroke="#6B7280" />
            <YAxis 
              stroke="#6B7280" 
              tickFormatter={formatYAxis}
              width={50}
            />
            <Tooltip 
              formatter={(value: number) => [formatTooltipValue(value), currentMetric.name]}
              labelFormatter={(label) => `Mois: ${label}`}
              contentStyle={{ 
                borderRadius: '0.5rem', 
                border: 'none', 
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
                padding: '0.75rem'
              }}
            />
            <Legend />
            <defs>
              <linearGradient id={`gradient-${activeMetric}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={currentMetric.color} stopOpacity={0.8}/>
                <stop offset="95%" stopColor={currentMetric.color} stopOpacity={0.1}/>
              </linearGradient>
            </defs>
            <Area 
              type="monotone" 
              dataKey={activeMetric} 
              stroke={currentMetric.color} 
              fill={`url(#gradient-${activeMetric})`} 
              strokeWidth={2}
              activeDot={{ r: 6, strokeWidth: 2, stroke: '#fff' }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
};

export default PerformanceChart;
