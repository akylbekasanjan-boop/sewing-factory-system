import { useState } from 'react';
import { statCards, productionOverTime, recentActivities, topProducts } from '../data';

export function useDashboard() {
  const [stats, setStats] = useState(statCards);
  const [productionData, setProductionData] = useState(productionOverTime);
  const [activities, setActivities] = useState(recentActivities);
  const [topProductsData, setTopProductsData] = useState(topProducts);
  const [loading, setLoading] = useState(false);

  const addActivity = (activity: typeof recentActivities[0]) => {
    setActivities(prev => [
      {
        ...activity,
        id: Date.now().toString()
      },
      ...prev
    ].slice(0, 10)); // Keep only the last 10 activities
  };

  const updateStat = (index: number, newValue: Partial<typeof statCards[0]>) => {
    setStats(prev => prev.map((stat, i) =>
      i === index ? { ...stat, ...newValue } : stat
    ));
  };

  const refreshData = async () => {
    setLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    setLoading(false);
  };

  return {
    stats,
    productionData,
    activities,
    topProducts: topProductsData,
    loading,
    addActivity,
    updateStat,
    refreshData
  };
}