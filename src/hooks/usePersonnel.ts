import { useState, useEffect } from 'react';
import { employees, attendance, personnelStats, Employee } from '../data';

interface PersonnelStats {
  totalEmployees: number;
  activeEmployees: number;
  OnVacation: number;
  onSickLeave: number;
  totalPayroll: number;
  presentToday: number;
  absentToday: number;
  lateToday: number;
}

export function usePersonnel() {
  const [data, setData] = useState(employees);
  const [attendanceData, setAttendanceData] = useState(attendance);
  const [stats, setStats] = useState<PersonnelStats>(personnelStats);
  const [loading, setLoading] = useState(false);

  const addEmployee = (employee: Omit<Employee, 'id'>) => {
    const newEmployee: Employee = {
      ...employee,
      id: Date.now().toString()
    };
    setData(prev => [...prev, newEmployee]);
  };

  const updateEmployeeStatus = (employeeId: string, newStatus: Employee['status']) => {
    setData(prev => prev.map(employee =>
      employee.id === employeeId
        ? { ...employee, status: newStatus }
        : employee
    ));
  };

  const updateEmployeeInfo = (employeeId: string, updates: Partial<Employee>) => {
    setData(prev => prev.map(employee =>
      employee.id === employeeId
        ? { ...employee, ...updates }
        : employee
    ));
  };

  const deleteEmployee = (employeeId: string) => {
    setData(prev => prev.filter(employee => employee.id !== employeeId));
  };

  const recordAttendance = (
    employeeId: string,
    date: string,
    status: typeof attendance[0]['status'],
    checkIn?: string,
    checkOut?: string
  ) => {
    setAttendanceData(prev => [
      {
        id: Date.now().toString(),
        employeeId,
        date,
        status,
        checkIn,
        checkOut
      },
      ...prev
    ]);
  };

  const refreshStats = () => {
    const updatedStats: PersonnelStats = {
      totalEmployees: data.length,
      activeEmployees: data.filter(e => e.status === 'active').length,
      OnVacation: data.filter(e => e.status === 'on-vacation').length,
      onSickLeave: data.filter(e => e.status === 'on-sick-leave').length,
      totalPayroll: data.reduce((sum, e) => sum + e.salary, 0),
      presentToday: attendanceData.filter(a =>
        a.date === new Date().toISOString().split('T')[0] && a.status === 'present'
      ).length,
      absentToday: attendanceData.filter(a =>
        a.date === new Date().toISOString().split('T')[0] && a.status === 'absent'
      ).length,
      lateToday: attendanceData.filter(a =>
        a.date === new Date().toISOString().split('T')[0] && a.status === 'late'
      ).length
    };
    setStats(updatedStats);
  };

  useEffect(() => {
    refreshStats();
  }, [data, attendanceData]);

  return {
    employees: data,
    attendance: attendanceData,
    stats,
    loading,
    addEmployee,
    updateEmployeeStatus,
    updateEmployeeInfo,
    deleteEmployee,
    recordAttendance,
    refreshStats
  };
}