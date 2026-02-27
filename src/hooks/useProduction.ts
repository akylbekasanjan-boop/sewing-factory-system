import { useState, useEffect } from 'react';
import { products, workshops, productionStats, Product } from '../data';

export function useProduction() {
  const [data, setData] = useState(products);
  const [workshopData, setWorkshopData] = useState(workshops);
  const [stats, setStats] = useState(productionStats);
  const [loading, setLoading] = useState(false);

  const updateProductStatus = (productId: string, newStatus: Product['status'], newProgress: number) => {
    setData(prev => prev.map(product =>
      product.id === productId
        ? { ...product, status: newStatus, progress: newProgress }
        : product
    ));
  };

  const addProduct = (product: Omit<Product, 'id'>) => {
    const newProduct: Product = {
      ...product,
      id: Date.now().toString()
    };
    setData(prev => [...prev, newProduct]);
  };

  const updateWorkshop = (workshopId: string, updates: Partial<typeof workshopData[0]>) => {
    setWorkshopData(prev => prev.map(workshop =>
      workshop.id === workshopId
        ? { ...workshop, ...updates }
        : workshop
    ));
  };

  const refreshStats = () => {
    setStats({
      totalProducts: data.length,
      completedProducts: data.filter(p => p.status === 'completed').length,
      inProgressProducts: data.filter(p => p.status === 'in-progress').length,
      pendingProducts: data.filter(p => p.status === 'pending').length,
      totalQuantity: data.reduce((sum, p) => sum + p.quantity, 0),
      averageProgress: Math.round(data.reduce((sum, p) => sum + p.progress, 0) / data.length)
    });
  };

  useEffect(() => {
    refreshStats();
  }, [data]);

  return {
    products: data,
    workshops: workshopData,
    stats,
    loading,
    updateProductStatus,
    addProduct,
    updateWorkshop,
    refreshStats
  };
}