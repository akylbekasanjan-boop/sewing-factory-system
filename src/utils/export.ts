export const exportToCSV = (data: any[], filename: string, headers: string[]) => {
  const csvContent = [
    headers.join(','),
    ...data.map(row => headers.map(h => JSON.stringify(row[h] || '')).join(','))
  ].join('\n');

  const blob = new Blob(['\ufeff' + csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);
  
  link.setAttribute('href', url);
  link.setAttribute('download', `${filename}.csv`);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

export const exportEmployees = (employees: any[]) => {
  const headers = ['id', 'name', 'position', 'team', 'phone', 'email', 'salary', 'status'];
  exportToCSV(employees, `employees_${new Date().toISOString().split('T')[0]}`, headers);
};

export const exportOrders = (orders: any[]) => {
  const headers = ['id', 'client', 'model', 'quantity', 'status', 'progress', 'plan', 'fact', 'cost', 'defect'];
  exportToCSV(orders, `orders_${new Date().toISOString().split('T')[0]}`, headers);
};

export const exportFinance = (transactions: any[]) => {
  const headers = ['id', 'type', 'amount', 'date', 'category', 'description'];
  exportToCSV(transactions, `finance_${new Date().toISOString().split('T')[0]}`, headers);
};

export const printReport = () => {
  window.print();
};