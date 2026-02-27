# API Documentation

## Overview

This document describes the custom hooks, data structures, and utility functions available in the Sewing Factory Management System.

## Custom Hooks API

### useProduction()

Hook for managing production data.

#### Returns

```typescript
{
  products: Product[];
  workshops: Workshop[];
  stats: ProductionStats;
  loading: boolean;
  updateProductStatus: (productId: string, newStatus: Product['status'], newProgress: number) => void;
  addProduct: (product: Omit<Product, 'id'>) => void;
  updateWorkshop: (workshopId: string, updates: Partial<Workshop>) => void;
  refreshStats: () => void;
}
```

#### Methods

**`updateProductStatus(productId, newStatus, newProgress)`**
- Updates the status and progress of a product
- Returns: `void`

**`addProduct(product)`**
- Adds a new product to the production queue
- Parameters: `Omit<Product, 'id'>` - Product data without ID
- Returns: `void`

**`updateWorkshop(workshopId, updates)`**
- Updates workshop information
- Parameters: 
  - `workshopId: string` - Workshop ID
  - `updates: Partial<Workshop>` - Partial workshop data to update
- Returns: `void`

#### Example

```typescript
const { products, updateProductStatus } = useProduction();

// Update product status
updateProductStatus('1', 'completed', 100);
```

---

### useFinance()

Hook for managing financial data.

#### Returns

```typescript
{
  transactions: Transaction[];
  budgets: Budget[];
  monthlyRevenue: MonthlyRevenue[];
  stats: FinanceStats;
  loading: boolean;
  addTransaction: (transaction: Omit<Transaction, 'id'>) => void;
  updateTransactionStatus: (transactionId: string, newStatus: Transaction['status']) => void;
  updateBudget: (budgetId: string, spent: number) => void;
  refreshStats: () => void;
}
```

#### Methods

**`addTransaction(transaction)`**
- Adds a new financial transaction
- Parameters: `Omit<Transaction, 'id'>` - Transaction data without ID
- Returns: `void`

**`updateTransactionStatus(transactionId, newStatus)`**
- Updates transaction status
- Parameters:
  - `transactionId: string` - Transaction ID
  - `newStatus: 'completed' | 'pending'` - New status
- Returns: `void`

**`updateBudget(budgetId, spent)`**
- Updates budget spending
- Parameters:
  - `budgetId: string` - Budget ID
  - `spent: number` - Amount spent
- Returns: `void`

#### Example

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

---

### usePersonnel()

Hook for managing personnel data.

#### Returns

```typescript
{
  employees: Employee[];
  attendance: Attendance[];
  stats: PersonnelStats;
  loading: boolean;
  addEmployee: (employee: Omit<Employee, 'id'>) => void;
  updateEmployeeStatus: (employeeId: string, newStatus: Employee['status']) => void;
  updateEmployeeInfo: (employeeId: string, updates: Partial<Employee>) => void;
  deleteEmployee: (employeeId: string) => void;
  recordAttendance: (employeeId, date, status, checkIn?, checkOut?) => void;
  refreshStats: () => void;
}
```

#### Methods

**`addEmployee(employee)`**
- Adds a new employee
- Parameters: `Omit<Employee, 'id'>` - Employee data without ID
- Returns: `void`

**`updateEmployeeStatus(employeeId, newStatus)`**
- Updates employee status
- Parameters:
  - `employeeId: string` - Employee ID
  - `newStatus: Employee['status']` - New status
- Returns: `void`

**`updateEmployeeInfo(employeeId, updates)`**
- Updates employee information
- Parameters:
  - `employeeId: string` - Employee ID
  - `updates: Partial<Employee>` - Partial employee data to update
- Returns: `void`

**`deleteEmployee(employeeId)`**
- Removes an employee from the system
- Parameters: `employeeId: string` - Employee ID
- Returns: `void`

**`recordAttendance(employeeId, date, status, checkIn?, checkOut?)`**
- Records employee attendance
- Parameters:
  - `employeeId: string` - Employee ID
  - `date: string` - Date in YYYY-MM-DD format
  - `status: Attendance['status']` - Attendance status
  - `checkIn?: string` - Check-in time (HH:MM format)
  - `checkOut?: string` - Check-out time (HH:MM format)
- Returns: `void`

#### Example

```typescript
const { recordAttendance } = usePersonnel();

// Record attendance
recordAttendance('1', '2024-01-20', 'present', '08:00', '17:30');
```

---

### useDashboard()

Hook for managing dashboard data.

#### Returns

```typescript
{
  stats: StatCard[];
  productionData: ProductionOverTime[];
  activities: RecentActivity[];
  topProducts: TopProduct[];
  loading: boolean;
  addActivity: (activity: RecentActivity) => void;
  updateStat: (index: number, newValue: Partial<StatCard>) => void;
  refreshData: () => Promise<void>;
}
```

#### Methods

**`addActivity(activity)`**
- Adds a new activity to the recent activities
- Parameters: `RecentActivity` - Activity data
- Returns: `void`

**`updateStat(index, newValue)`**
- Updates a stat card
- Parameters:
  - `index: number` - Stat card index
  - `newValue: Partial<StatCard>` - Partial stat data to update
- Returns: `void`

**`refreshData()`**
- Refreshes all dashboard data
- Returns: `Promise<void>`

#### Example

```typescript
const { addActivity } = useDashboard();

addActivity({
  type: 'production',
  message: 'Завершен заказ: Кошелек мужской (500 шт)',
  time: '2 часа назад'
});
```

---

### useQRScanner()

Hook for QR code scanning functionality.

#### Returns

```typescript
{
  scanning: boolean;
  lastResult: ScanResult | null;
  recentScans: ScanResult[];
  scanQRCode: (code: string) => ScanResult;
  startScanning: () => void;
  stopScanning: () => void;
  clearLastResult: () => void;
  clearHistory: () => void;
  isValidCode: (code: string) => boolean;
}
```

#### Methods

**`scanQRCode(code)`**
- Scans a QR code and returns result
- Parameters: `code: string` - QR code string
- Returns: `ScanResult` - Scan result object

**`startScanning()`**
- Starts the QR scanning process
- Returns: `void`

**`stopScanning()`**
- Stops the QR scanning process
- Returns: `void`

**`isValidCode(code)`**
- Checks if a QR code exists in the system
- Parameters: `code: string` - QR code string
- Returns: `boolean`

#### Example

```typescript
const { scanQRCode, startScanning, stopScanning } = useQRScanner();

// Start scanning
startScanning();

// Scan a code
const result = scanQRCode('EMP-001');

if (result.success) {
  console.log('Found:', result.data);
}

// Stop scanning
stopScanning();
```

---

## Data Types

### Product

```typescript
interface Product {
  id: string;
  name: string;
  category: string;
  quantity: number;
  status: 'completed' | 'in-progress' | 'pending';
  deadline: string; // YYYY-MM-DD
  progress: number; // 0-100
}
```

### Workshop

```typescript
interface Workshop {
  id: string;
  name: string;
  capacity: number;
  currentLoad: number;
  supervisors: number;
  workers: number;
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
  hireDate: string; // YYYY-MM-DD
  salary: number;
  phone: string;
  email: string;
}
```

### Attendance

```typescript
interface Attendance {
  id: string;
  employeeId: string;
  date: string; // YYYY-MM-DD
  status: 'present' | 'absent' | 'late' | 'on-vacation' | 'on-sick-leave';
  checkIn?: string; // HH:MM
  checkOut?: string; // HH:MM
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
  date: string; // YYYY-MM-DD
  status: 'completed' | 'pending';
}
```

### Budget

```typescript
interface Budget {
  id: string;
  category: string;
  planned: number;
  spent: number;
  remaining: number;
}
```

### QRCode

```typescript
interface QRCode {
  id: string;
  code: string;
  type: 'employee' | 'order' | 'product' | 'material';
  name: string;
  data: Record<string, any>;
  createdAt: string; // YYYY-MM-DD
}
```

### StatCard

```typescript
interface StatCard {
  title: string;
  value: string | number;
  change: number;
  trend: 'up' | 'down';
}
```

### RecentActivity

```typescript
interface RecentActivity {
  id: string;
  type: 'production' | 'finance' | 'personnel';
  message: string;
  time: string;
}
```

### ScanResult

```typescript
interface ScanResult {
  success: boolean;
  message: string;
  data?: QRCode;
}
```

---

## Utility Functions

### Formatters

All formatters can be imported from `utils/formatters.ts`.

#### `formatMoney(value, currency?)`

Formats a number as currency.

```typescript
formatMoney(150000) // "150 000 ₸"
formatMoney(150000, 'RUB') // "150 000 ₽"
```

#### `formatNumber(value, decimals?)`

Formats a number with specified decimals.

```typescript
formatNumber(1500.45) // "1 500"
formatNumber(1500.45, 2) // "1 500,45"
```

#### `formatDate(date)`

Formats a date as DD.MM.YYYY.

```typescript
formatDate('2024-01-20') // "20.01.2024"
formatDate(new Date()) // Current date
```

#### `formatDateTime(date)`

Formats a date and time as DD.MM.YYYY HH:MM.

```typescript
formatDateTime('2024-01-20T14:30:00') // "20.01.2024, 14:30"
```

#### `formatTime(date)`

Formats time as HH:MM.

```typescript
formatTime('2024-01-20T14:30:00') // "14:30"
```

#### `formatPercentage(value, decimals?)`

Formats a number as percentage.

```typescript
formatPercentage(12.5) // "12,5%"
formatPercentage(12.56, 1) // "12,6%"
```

---

## Constants

All constants can be imported from `utils/constants.ts`.

### COLORS

```typescript
COLORS = {
  primary: '#1a237e',
  secondary: '#6366f1',
  success: '#00c853',
  warning: '#ff9100',
  danger: '#ff1744',
  info: '#00b0ff',
  gray: { ... },
  chart: { ... }
}
```

### STATUS_COLORS

Maps status values to color constants.

### PRODUCT_CATEGORIES

```typescript
['Аксессуары', 'Сумки', 'Рюкзаки', 'Кошельки', 'Перчатки', 'Пояса']
```

### WORKSHOP_TYPES

```typescript
['Раскройный цех', 'Пошивочный цех', 'Сборочный цех', 'Упаковочный цех', 'Склад']
```

### POSITIONS

```typescript
['Мастер пошива', 'Закройщик', 'Сборщик изделий', 'Упаковщик', ...]
```

### FINANCE_CATEGORIES

```typescript
{
  income: ['Продажи', 'Услуги', 'Прочее'],
  expense: ['Материалы', 'Зарплата', 'Электричество', ...]
}
```

---

## Error Handling

All hooks include error handling internally. Errors are logged to console and the state remains unchanged.

### Best Practices

1. Always check loading state before performing operations
2. Validate data before passing to functions
3. Use TypeScript types for type safety
4. Refresh stats after data updates

```typescript
const { addProduct, loading, refreshStats } = useProduction();

if (!loading) {
  try {
    addProduct(newProduct);
    refreshStats();
  } catch (error) {
    console.error('Error adding product:', error);
  }
}
```

---

## TypeScript Support

The entire API is fully typed with TypeScript. Import types from the data files:

```typescript
import type { Product, Employee, Transaction } from 'src/data';
```