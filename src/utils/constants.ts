export const COLORS = {
  primary: '#1a237e',
  secondary: '#6366f1',
  success: '#00c853',
  warning: '#ff9100',
  danger: '#ff1744',
  info: '#00b0ff',
  gray: {
    50: '#f9fafb',
    100: '#f3f4f6',
    200: '#e5e7eb',
    300: '#d1d5db',
    400: '#9ca3af',
    500: '#6b7280',
    600: '#4b5563',
    700: '#374151',
    800: '#1f2937',
    900: '#111827',
  },
  chart: {
    blue: '#60a5fa',
    green: '#4ade80',
    orange: '#fb923c',
    purple: '#a78bfa',
    red: '#f87171',
  }
} as const;

export const STATUS_COLORS = {
  active: COLORS.success,
  'in-progress': COLORS.info,
  pending: COLORS.warning,
  completed: COLORS.success,
  cancelled: COLORS.danger,
  'on-vacation': COLORS.info,
  'on-sick-leave': COLORS.warning,
  inactive: COLORS.danger,
  present: COLORS.success,
  absent: COLORS.danger,
  late: COLORS.warning,
} as const;

export const PRODUCT_CATEGORIES = [
  'Аксессуары',
  'Сумки',
  'Рюкзаки',
  'Кошельки',
  'Перчатки',
  'Пояса',
] as const;

export const WORKSHOP_TYPES = [
  'Раскройный цех',
  'Пошивочный цех',
  'Сборочный цех',
  'Упаковочный цех',
  'Склад',
] as const;

export const POSITIONS = [
  'Мастер пошива',
  'Закройщик',
  'Сборщик изделий',
  'Упаковщик',
  'Контролер качества',
  'Начальник цеха',
  'Бригадир',
  'Швея',
] as const;

export const FINANCE_CATEGORIES = {
  income: [
    'Продажи',
    'Услуги',
    'Прочее',
  ],
  expense: [
    'Материалы',
    'Зарплата',
    'Электричество',
    'Аренда',
    'Реклама',
    'Оборудование',
    'Прочее',
  ]
} as const;

export const QR_TYPES = [
  'employee',
  'order',
  'product',
  'material',
] as const;