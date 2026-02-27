export interface Product {
  id: string;
  name: string;
  category: string;
  quantity: number;
  status: 'completed' | 'in-progress' | 'pending';
  deadline: string;
  progress: number;
}

export interface Workshop {
  id: string;
  name: string;
  capacity: number;
  currentLoad: number;
  supervisors: number;
  workers: number;
}

export const products: Product[] = [
  {
    id: '1',
    name: 'Кошелек мужской',
    category: 'Аксессуары',
    quantity: 500,
    status: 'completed',
    deadline: '2024-01-15',
    progress: 100
  },
  {
    id: '2',
    name: 'Сумка женская',
    category: 'Сумки',
    quantity: 300,
    status: 'in-progress',
    deadline: '2024-01-20',
    progress: 75
  },
  {
    id: '3',
    name: 'Рюкзак школьный',
    category: 'Рюкзаки',
    quantity: 1000,
    status: 'in-progress',
    deadline: '2024-01-25',
    progress: 45
  },
  {
    id: '4',
    name: 'Пояс кожаный',
    category: 'Аксессуары',
    quantity: 800,
    status: 'pending',
    deadline: '2024-02-01',
    progress: 0
  },
  {
    id: '5',
    name: 'Портфель деловой',
    category: 'Сумки',
    quantity: 150,
    status: 'pending',
    deadline: '2024-02-10',
    progress: 0
  }
];

export const workshops: Workshop[] = [
  {
    id: '1',
    name: 'Раскройный цех',
    capacity: 1000,
    currentLoad: 850,
    supervisors: 2,
    workers: 25
  },
  {
    id: '2',
    name: 'Пошивочный цех №1',
    capacity: 800,
    currentLoad: 720,
    supervisors: 3,
    workers: 35
  },
  {
    id: '3',
    name: 'Пошивочный цех №2',
    capacity: 600,
    currentLoad: 480,
    supervisors: 2,
    workers: 28
  },
  {
    id: '4',
    name: 'Сборочный цех',
    capacity: 500,
    currentLoad: 350,
    supervisors: 2,
    workers: 20
  },
  {
    id: '5',
    name: 'Упаковочный цех',
    capacity: 1200,
    currentLoad: 900,
    supervisors: 1,
    workers: 15
  }
];

export const productionStats = {
  totalProducts: products.length,
  completedProducts: products.filter(p => p.status === 'completed').length,
  inProgressProducts: products.filter(p => p.status === 'in-progress').length,
  pendingProducts: products.filter(p => p.status === 'pending').length,
  totalQuantity: products.reduce((sum, p) => sum + p.quantity, 0),
  averageProgress: Math.round(products.reduce((sum, p) => sum + p.progress, 0) / products.length)
};