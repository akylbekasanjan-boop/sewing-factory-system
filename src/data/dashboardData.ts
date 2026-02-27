export interface StatCard {
  title: string;
  value: string | number;
  change: number;
  trend: 'up' | 'down';
}

export interface RecentActivity {
  id: string;
  type: 'production' | 'finance' | 'personnel';
  message: string;
  time: string;
}

export const statCards: StatCard[] = [
  {
    title: 'Продажи за месяц',
    value: '355 000 ₸',
    change: 12.5,
    trend: 'up'
  },
  {
    title: 'Заказы в работе',
    value: 3,
    change: -8,
    trend: 'down'
  },
  {
    title: 'Сотрудников',
    value: 8,
    change: 0,
    trend: 'up'
  },
  {
    title: 'Загрузка цехов',
    value: '78%',
    change: 5,
    trend: 'up'
  }
];

export const productionOverTime = [
  { month: 'Авг', completed: 120, inProgress: 45 },
  { month: 'Сен', completed: 145, inProgress: 52 },
  { month: 'Окт', completed: 168, inProgress: 48 },
  { month: 'Ноя', completed: 195, inProgress: 65 },
  { month: 'Дек', completed: 230, inProgress: 72 },
  { month: 'Янв', completed: 185, inProgress: 58 }
];

export const recentActivities: RecentActivity[] = [
  {
    id: '1',
    type: 'production',
    message: 'Завершен заказ: Кошелек мужской (500 шт)',
    time: '2 часа назад'
  },
  {
    id: '2',
    type: 'finance',
    message: 'Поступление платежа: 150 000 ₸',
    time: '3 часа назад'
  },
  {
    id: '3',
    type: 'personnel',
    message: 'Ахметов Нурсултан вышел на смену',
    time: '5 часов назад'
  },
  {
    id: '4',
    type: 'production',
    message: 'Запущен заказ: Рюкзак школьный (1000 шт)',
    time: '1 день назад'
  },
  {
    id: '5',
    type: 'finance',
    message: 'Оплата материалов: 45 000 ₸',
    time: '1 день назад'
  },
  {
    id: '6',
    type: 'personnel',
    message: 'Смирнов Дмитрий ушел на больничный',
    time: '2 дня назад'
  }
];

export const topProducts = [
  {
    name: 'Кошелек мужской',
    quantity: 500,
    revenue: 150000,
    percentage: 35
  },
  {
    name: 'Сумка женская',
    quantity: 300,
    revenue: 120000,
    percentage: 28
  },
  {
    name: 'Рюкзак школьный',
    quantity: 1000,
    revenue: 85000,
    percentage: 20
  },
  {
    name: 'Пояс кожаный',
    quantity: 800,
    revenue: 40000,
    percentage: 10
  },
  {
    name: 'Портфель деловой',
    quantity: 150,
    revenue: 30000,
    percentage: 7
  }
];