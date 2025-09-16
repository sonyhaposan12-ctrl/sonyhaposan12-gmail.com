
import React from 'react';

interface StatCardProps {
  title: string;
  value: number | string;
  icon: JSX.Element;
}

const StatCard: React.FC<StatCardProps> = ({ title, value, icon }) => {
  return (
    <div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-lg flex items-center justify-between">
      <div>
        <p className="text-sm font-medium text-slate-500 dark:text-slate-400 uppercase">{title}</p>
        <p className="text-3xl font-bold text-slate-900 dark:text-slate-100">{value}</p>
      </div>
      <div className="bg-slate-100 dark:bg-slate-700 p-3 rounded-full">
        {icon}
      </div>
    </div>
  );
};

export default StatCard;