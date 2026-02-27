export interface Employee {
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

export interface Attendance {
  id: string;
  employeeId: string;
  date: string;
  status: 'present' | 'absent' | 'late' | 'on-vacation' | 'on-sick-leave';
  checkIn?: string;
  checkOut?: string;
}

export const employees: Employee[] = [
  {
    id: '1',
    name: 'Ахметов Нурсултан',
    position: 'Мастер пошива',
    workshop: 'Пошивочный цех №1',
    status: 'active',
    hireDate: '2020-03-15',
    salary: 180000,
    phone: '+7 701 123 4567',
    email: 'nursultan@sewing.kz'
  },
  {
    id: '2',
    name: 'Иванов Петр',
    position: 'Закройщик',
    workshop: 'Раскройный цех',
    status: 'active',
    hireDate: '2019-06-10',
    salary: 200000,
    phone: '+7 702 234 5678',
    email: 'peter@sewing.kz'
  },
  {
    id: '3',
    name: 'Сидорова Анна',
    position: 'Сборщик изделий',
    workshop: 'Сборочный цех',
    status: 'on-vacation',
    hireDate: '2021-01-20',
    salary: 150000,
    phone: '+7 703 345 6789',
    email: 'anna@sewing.kz'
  },
  {
    id: '4',
    name: 'Козлова Мария',
    position: 'Упаковщик',
    workshop: 'Упаковочный цех',
    status: 'active',
    hireDate: '2022-04-05',
    salary: 140000,
    phone: '+7 704 456 7890',
    email: 'maria@sewing.kz'
  },
  {
    id: '5',
    name: 'Смирнов Дмитрий',
    position: 'Мастер пошива',
    workshop: 'Пошивочный цех №2',
    status: 'on-sick-leave',
    hireDate: '2020-11-12',
    salary: 180000,
    phone: '+7 705 567 8901',
    email: 'dmitry@sewing.kz'
  },
  {
    id: '6',
    name: 'Попова Елена',
    position: 'Контролер качества',
    workshop: 'Сборочный цех',
    status: 'active',
    hireDate: '2021-07-25',
    salary: 160000,
    phone: '+7 706 678 9012',
    email: 'elena@sewing.kz'
  },
  {
    id: '7',
    name: 'Кузнецов Алексей',
    position: 'Начальник цеха',
    workshop: 'Пошивочный цех №1',
    status: 'active',
    hireDate: '2018-02-14',
    salary: 250000,
    phone: '+7 707 789 0123',
    email: 'alexey@sewing.kz'
  },
  {
    id: '8',
    name: 'Морозова Ольга',
    position: 'Закройщик',
    workshop: 'Раскройный цех',
    status: 'active',
    hireDate: '2019-09-30',
    salary: 200000,
    phone: '+7 708 890 1234',
    email: 'olga@sewing.kz'
  }
];

export const attendance: Attendance[] = [
  {
    id: '1',
    employeeId: '1',
    date: '2024-01-18',
    status: 'present',
    checkIn: '08:00',
    checkOut: '17:30'
  },
  {
    id: '2',
    employeeId: '2',
    date: '2024-01-18',
    status: 'present',
    checkIn: '07:50',
    checkOut: '17:00'
  },
  {
    id: '3',
    employeeId: '3',
    date: '2024-01-18',
    status: 'on-vacation'
  },
  {
    id: '4',
    employeeId: '4',
    date: '2024-01-18',
    status: 'present',
    checkIn: '08:05',
    checkOut: '17:15'
  },
  {
    id: '5',
    employeeId: '5',
    date: '2024-01-18',
    status: 'on-sick-leave'
  },
  {
    id: '6',
    employeeId: '6',
    date: '2024-01-18',
    status: 'present',
    checkIn: '08:00',
    checkOut: '17:45'
  },
  {
    id: '7',
    employeeId: '7',
    date: '2024-01-18',
    status: 'late',
    checkIn: '08:30',
    checkOut: '17:30'
  },
  {
    id: '8',
    employeeId: '8',
    date: '2024-01-18',
    status: 'present',
    checkIn: '07:55',
    checkOut: '17:20'
  }
];

export const personnelStats = {
  totalEmployees: employees.length,
  activeEmployees: employees.filter(e => e.status === 'active').length,
  OnVacation: employees.filter(e => e.status === 'on-vacation').length,
  onSickLeave: employees.filter(e => e.status === 'on-sick-leave').length,
  totalPayroll: employees.reduce((sum, e) => sum + e.salary, 0),
  presentToday: attendance.filter(a => a.status === 'present').length,
  absentToday: attendance.filter(a => a.status === 'absent').length,
  lateToday: attendance.filter(a => a.status === 'late').length
};