export interface QRCode {
  id: string;
  code: string;
  type: 'employee' | 'order' | 'product' | 'material';
  name: string;
  data: Record<string, any>;
  createdAt: string;
}

export const mockQRCodes: QRCode[] = [
  {
    id: '1',
    code: 'EMP-001',
    type: 'employee',
    name: 'Ахметов Нурсултан',
    data: {
      employeeId: '1',
      position: 'Мастер пошива',
      workshop: 'Пошивочный цех №1',
      status: 'active'
    },
    createdAt: '2024-01-01'
  },
  {
    id: '2',
    code: 'EMP-002',
    type: 'employee',
    name: 'Иванов Петр',
    data: {
      employeeId: '2',
      position: 'Закройщик',
      workshop: 'Раскройный цех',
      status: 'active'
    },
    createdAt: '2024-01-01'
  },
  {
    id: '3',
    code: 'ORD-1234',
    type: 'order',
    name: 'Заказ №1234',
    data: {
      orderId: '1234',
      product: 'Кошелек мужской',
      quantity: 500,
      status: 'completed',
      customer: 'ООО "Лучший товар"'
    },
    createdAt: '2024-01-05'
  },
  {
    id: '4',
    code: 'ORD-1235',
    type: 'order',
    name: 'Заказ №1235',
    data: {
      orderId: '1235',
      product: 'Сумка женская',
      quantity: 300,
      status: 'in-progress',
      customer: 'ИП Петрова А.С.'
    },
    createdAt: '2024-01-08'
  },
  {
    id: '5',
    code: 'PRD-WLT-001',
    type: 'product',
    name: 'Кошелек мужской',
    data: {
      productId: 'WLT-001',
      category: 'Аксессуары',
      price: 300,
      materials: ['Кожа коричневая', 'Фурнитура металлическая']
    },
    createdAt: '2024-01-01'
  },
  {
    id: '6',
    code: 'MAT-LTH-BRN-001',
    type: 'material',
    name: 'Кожа коричневая',
    data: {
      materialId: 'LTH-BRN-001',
      type: 'Кожа натуральная',
      quantity: 150,
      unit: 'кв.м',
      supplier: 'Кожпром'
    },
    createdAt: '2024-01-01'
  },
  {
    id: '7',
    code: 'EMP-003',
    type: 'employee',
    name: 'Сидорова Анна',
    data: {
      employeeId: '3',
      position: 'Сборщик изделий',
      workshop: 'Сборочный цех',
      status: 'on-vacation'
    },
    createdAt: '2024-01-01'
  },
  {
    id: '8',
    code: 'ORD-1236',
    type: 'order',
    name: 'Заказ №1236',
    data: {
      orderId: '1236',
      product: 'Рюкзак школьный',
      quantity: 1000,
      status: 'in-progress',
      customer: 'Магазин "Все для школы"'
    },
    createdAt: '2024-01-12'
  }
];

export const validQRCodes = mockQRCodes.map(qr => qr.code);

export function findQRCode(code: string): QRCode | undefined {
  return mockQRCodes.find(qr => qr.code === code);
}

export function isQRCodeValid(code: string): boolean {
  return validQRCodes.includes(code);
}