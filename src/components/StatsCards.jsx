// components/StatsCards.jsx
import React from 'react';
import {
  DollarSign,
  Package,
  Users,
  TrendingUp
} from 'lucide-react';

const StatsCards = () => {
  const statsData = [
    {
      title: 'Total Revenue',
      value: '$45,231.89',
      change: '+12.5%',
      icon: DollarSign,
      iconColor: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20',
      borderColor: 'border-green-200 dark:border-green-800'
    },
    {
      title: 'Total Orders',
      value: '2,341',
      change: '+8.2%',
      icon: Package,
      iconColor: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20',
      borderColor: 'border-blue-200 dark:border-blue-800'
    },
    {
      title: 'Total Customers',
      value: '12,345',
      change: '+15.3%',
      icon: Users,
      iconColor: 'text-orange-600',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20',
      borderColor: 'border-orange-200 dark:border-orange-800'
    },
    {
      title: 'Conversion Rate',
      value: '4.5%',
      change: '+2.1%',
      icon: TrendingUp,
      iconColor: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20',
      borderColor: 'border-purple-200 dark:border-purple-800'
    }
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {statsData.map((stat, index) => {
        const Icon = stat.icon;

        return (
          <div
            key={index}
            className={`rounded-xl p-5 border ${stat.bgColor} ${stat.borderColor}`}
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-300">
                  {stat.title}
                </p>

                <p className="text-2xl font-bold mt-2 text-gray-900 dark:text-white">
                  {stat.value}
                </p>

                <p className="text-sm text-green-600 dark:text-green-400 mt-1">
                  {stat.change} from last month
                </p>
              </div>

              <div
                className={`p-3 rounded-lg bg-white dark:bg-gray-800 ${stat.iconColor}`}
              >
                <Icon className="w-6 h-6" />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default StatsCards;
