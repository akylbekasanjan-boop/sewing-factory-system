# 🧵 Sewing Factory Management System

Единая цифровая система управления швейной фабрикой

## 📋 Overview

Современная веб-система для управления швейным производством, включающая:
- Дашборд с ключевыми показателями
- Управление производством и заказами
- Финансовый учет и отчетность
- Управление персоналом и табелем
- QR-сканер для отслеживания сотрудников
- Система авторизации пользователей
- Экспорт данных в CSV

## 🚀 Features

### 🔐 Authentication
- Система авторизации
- Ролевое управление (admin, manager, worker)
- Защищенные маршруты
- Сохранение сессии

### 📊 Dashboard
- Ключевые показатели эффективности (KPI)
- Динамика производства
- Последние действия и деятельности
- Автоматическое обновление данных
- Быстрые действия
- Печать отчетов

### 🏭 Production Module
- **Полное управление заказами**
  - Создание новых заказов
  - Редактирование заказов
  - Удаление заказов
  - Отслеживание прогресса
- Отслеживание прогресса производства
- Управление цехами и загрузкой
- Статистика по категориям продукции
- Графики план/факт
- Выявление узких мест
- **Экспорт заказов в CSV**

### 💰 Finance Module
- Учет доходов и расходов
- Управление бюджетами
- Графики финансовой динамики
- Прогнозирование расходов
- Движение денежных средств (ДХО)
- Расходы по категориям
- Прибыль по заказам

### 👥 Personnel Module
- **Полное управление сотрудниками**
  - Создание карточек сотрудников
  - Редактирование данных
  - Удаление сотрудников
  - Управление статусами
- Управление бригадами
- Рейтинг эффективности сотрудников
- Фонд оплаты труда
- **Экспорт сотрудников в CSV**

### 📱 QR Scanner
- **Реальное сканирование QR-кодов** (html5-qrcode)
- Автоматический табель учета рабочего времени
- История посещений
- Ручной ввод данных
- Фиксация опозданий
- Авто-формирование табеля

## 🛠️ Tech Stack

- **Frontend**: React 18, TypeScript
- **Build Tool**: Vite 5
- **Routing**: React Router DOM
- **Charts**: Recharts
- **QR Scanning**: HTML5-QRCode
- **Date Handling**: date-fns

## 📦 Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 📂 Project Structure

```
sewing-factory-system/
├── public/                 # Static assets
├── src/
│   ├── components/         # React components
│   │   ├── Header.tsx
│   │   └── Sidebar.tsx
│   ├── data/              # Mock data and interfaces
│   │   ├── productionData.ts
│   │   ├── financeData.ts
│   │   ├── personnelData.ts
│   │   ├── dashboardData.ts
│   │   ├── qrData.ts
│   │   └── index.ts
│   ├── hooks/             # Custom React hooks
│   │   ├── useProduction.ts
│   │   ├── useFinance.ts
│   │   ├── usePersonnel.ts
│   │   ├── useDashboard.ts
│   │   ├── useQRScanner.ts
│   │   └── index.ts
│   ├── pages/             # Page components
│   │   ├── Dashboard.tsx
│   │   ├── Production.tsx
│   │   ├── Finance.tsx
│   │   ├── Personnel.tsx
│   │   └── QRScanner.tsx
│   ├── styles/            # CSS styles
│   │   ├── App.css
│   │   ├── index.css
│   │   └── components.css
│   ├── utils/             # Utility functions
│   │   ├── formatters.ts
│   │   ├── constants.ts
│   │   └── index.ts
│   ├── App.tsx            # Main app component
│   └── main.jsx           # Entry point
├── package.json
├── tsconfig.json
├── vite.config.js
└── README.md
```

## 🎨 Design

Система использует современный темный дизайн с:
- Градиентными акцентами
- Плавными анимациями
- Адаптивным интерфейсом
- Интуитивной навигацией

## 📊 Data Models

### Product
```typescript
interface Product {
  id: string;
  name: string;
  category: string;
  quantity: number;
  status: 'completed' | 'in-progress' | 'pending';
  deadline: string;
  progress: number;
}
```

### Employee
```typescript
interface Employee {
  id: string;
  name: string;
  position: string;
  workshop: string;
  status: 'active' | 'on-vacation' | 'on-sick-leave' | 'inactive';
  hireDate: string;
  salary: number;
  phone: string;
  email: string;
}
```

### Transaction
```typescript
interface Transaction {
  id: string;
  type: 'income' | 'expense';
  category: string;
  description: string;
  amount: number;
  date: string;
  status: 'completed' | 'pending';
}
```

## 🔄 Custom Hooks

### useProduction
Управление данными производства:
```typescript
const { products, workshops, stats, updateProductStatus, addProduct } = useProduction();
```

### useFinance
Управление финансовыми данными:
```typescript
const { transactions, budgets, stats, addTransaction } = useFinance();
```

### usePersonnel
Управление персоналом:
```typescript
const { employees, stats, addEmployee, updateEmployeeStatus } = usePersonnel();
```

### useDashboard
Управление дашбордом:
```typescript
const { stats, activities, productionData, refreshData } = useDashboard();
```

### useQRScanner
QR-сканирование:
```typescript
const { scanning, lastResult, scanQRCode, startScanning, stopScanning } = useQRScanner();
```

## 🎯 Usage Examples

### Сканирование QR-кода сотрудника

```typescript
const { scanQRCode, startScanning } = useQRScanner();

const handleScan = (code: string) => {
  const result = scanQRCode(code);
  if (result.success) {
    console.log('Сотрудник найден:', result.data);
  }
};
```

### Обновление статуса заказа

```typescript
const { updateProductStatus } = useProduction();

updateProductStatus('order-123', 'completed', 100);
```

### Добавление финансовой операции

```typescript
const { addTransaction } = useFinance();

addTransaction({
  type: 'expense',
  category: 'Материалы',
  description: 'Покупка ткани',
  amount: 50000,
  date: '2024-01-20',
  status: 'pending'
});
```

## 🧪 Development

### Добавление новой страницы

1. Создайте компонент страницы в `src/pages/`
2. Добавьте route в `App.tsx`
3. Обновите навигацию в `Sidebar.tsx` и `bottom-nav`

### Добавление новых данных

Редактируйте файлы в `src/data/`:
- `productionData.ts` - данные производства
- `financeData.ts` - финансовые данные
- `personnelData.ts` - данные персонала
- `dashboardData.ts` - данные дашборда
- `qrData.ts` - QR-коды

### Изменение стилей

Все стили находятся в `src/styles/`:
- `index.css` - глобальные стили и переменные
- `App.css` - стили приложения
- `components.css` - стили компонентов

## 📝 Future Enhancements

- [ ] Интеграция с реальным бэкендом
- [ ] Firebase Authency для авторизации
- [ ] Push-уведомления
- [ ] Экспорт отчетов в PDF/Excel
- [ ] Настраиваемые дашборды
- [ ] Интеграция с 1С

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 👥 Authors

- **Development Team** - Sewing Factory System

## 🙏 Acknowledgments

- Design inspiration from modern SaaS applications
- Icons from emoji sets
- Charts powered by Recharts