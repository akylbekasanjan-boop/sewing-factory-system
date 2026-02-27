import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import Modal from '../components/Modal';
import EmployeeForm, { EmployeeFormData } from '../components/EmployeeForm';
import { exportEmployees } from '../utils/export';

const teams = [
  { id: 1, name: 'Бригада №1', leader: 'Алексеев А.А.', members: 10, efficiency: 94, completed: 450, defect: 0.8, norm: 105 },
  { id: 2, name: 'Бригада №2', leader: 'Петров В.С.', members: 12, efficiency: 87, completed: 520, defect: 1.5, norm: 98 },
  { id: 3, name: 'Бригада №3', leader: 'Сидоров И.П.', members: 12, efficiency: 97, completed: 610, defect: 0.5, norm: 112 },
  { id: 4, name: 'Бригада №4', leader: 'Козлова Е.В.', members: 8, efficiency: 91, completed: 340, defect: 1.2, norm: 102 },
  { id: 5, name: 'Бригада №5', leader: 'Михайлов Д.О.', members: 6, efficiency: 85, completed: 180, defect: 2.1, norm: 95 },
];

const employeeRatings = [
  { name: 'Смирнова О.', team: 'Бригада №3', position: 'Швея', rating: 98, orders: 85 },
  { name: 'Кузнецова М.', team: 'Бригада №1', position: 'Швея', rating: 96, orders: 78 },
  { name: 'Волков А.', team: 'Бригада №3', position: 'Бригадир', rating: 95, orders: 72 },
  { name: 'Новиков П.', team: 'Бригада №4', position: 'Швея', rating: 94, orders: 68 },
  { name: 'Морозова Н.', team: 'Бригада №2', position: 'Швея', rating: 92, orders: 65 },
];

const chartData = [
  { team: 'Б-1', efficiency: 94 },
  { team: 'Б-2', efficiency: 87 },
  { team: 'Б-3', efficiency: 97 },
  { team: 'Б-4', efficiency: 91 },
  { team: 'Б-5', efficiency: 85 },
];

const Personnel: React.FC = () => {
  const [activeTab, setActiveTab] = useState('employees');
  const [selectedTeam, setSelectedTeam] = useState<number | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState<EmployeeFormData | null>(null);

  const employees: EmployeeFormData[] = [
    { id: '1', name: 'Смирнова О.', position: 'Швея', team: 'Бригада №3', phone: '+7 700 123 4567', email: 'a@example.com', salary: 40000, status: 'active' },
    { id: '2', name: 'Кузнецова М.', position: 'Швея', team: 'Бригада №1', phone: '+7 700 234 5678', email: 'ku@example.com', salary: 38000, status: 'active' },
    { id: '3', name: 'Волков А.', position: 'Бригадир', team: 'Бригада №3', phone: '+7 700 345 6789', email: 'volkov@example.com', salary: 55000, status: 'active' },
    { id: '4', name: 'Новиков П.', position: 'Швея', team: 'Бригада №4', phone: '+7 700 456 7890', email: 'novikov@example.com', salary: 40000, status: 'active' },
    { id: '5', name: 'Морозова Н.', position: 'Швея', team: 'Бригада №2', phone: '+7 700 567 8901', email: 'morozova@example.com', salary: 35000, status: 'on-vacation' },
    { id: '6', name: 'Сизова Т.', position: 'Контролер ОТК', team: 'ОТК', phone: '+7 700 678 9012', email: 'sizova@example.com', salary: 45000, status: 'active' },
    { id: '7', name: 'Петров С.', position: 'Раскройщик', team: 'Цех раскроя', phone: '+7 700 789 0123', email: 'petrov@example.com', salary: 42000, status: 'on-sick-leave' },
    { id: '8', name: 'Соколова Е.', position: 'Швея', team: 'Бригада №3', phone: '+7 700 890 1234', email: 'sokolova@example.com', salary: 40000, status: 'active' },
  ];

  const [employeeList, setEmployeeList] = useState(employees);

  const handleAddEmployee = () => {
    setEditingEmployee(null);
    setShowModal(true);
  };

  const handleEditEmployee = (employee: EmployeeFormData) => {
    setEditingEmployee(employee);
    setShowModal(true);
  };

  const handleSubmitEmployee = (data: EmployeeFormData) => {
    if (editingEmployee) {
      setEmployeeList(prev => prev.map(emp => 
        emp.id === editingEmployee.id ? { ...data, id: editingEmployee.id } : emp
      ));
    } else {
      const newEmployee = { ...data, id: Date.now().toString() };
      setEmployeeList(prev => [...prev, newEmployee]);
    }
    setShowModal(false);
    setEditingEmployee(null);
  };

  const handleDeleteEmployee = (id: string) => {
    if (confirm('Вы уверены, что хотите удалить сотрудника?')) {
      setEmployeeList(prev => prev.filter(emp => emp.id !== id));
    }
  };

  const formatMoney = (value: number) => {
    return new Intl.NumberFormat('ru-RU', { style: 'currency', currency: 'RUB', maximumFractionDigits: 0 }).format(value);
  };

  const totalEmployees = teams.reduce((sum, t) => sum + t.members, 0);
  const avgEfficiency = Math.round(teams.reduce((sum, t) => sum + t.efficiency, 0) / teams.length);
  const totalOrders = teams.reduce((sum, t) => sum + t.completed, 0);
  const avgDefect = (teams.reduce((sum, t) => sum + t.defect, 0) / teams.length).toFixed(1);

  const bestTeam = teams.reduce((best, t) => t.efficiency > best.efficiency ? t : best, teams[0]);

  return (
    <div className="fade-in">
      {/* Main Stats */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-label">Всего сотрудников</div>
          <div className="stat-value">{totalEmployees}</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Бригад</div>
          <div className="stat-value">{teams.length}</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Средняя эфф-ть</div>
          <div className="stat-value">{avgEfficiency}%</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Текучесть</div>
          <div className="stat-value" style={{ color: '#00c853' }}>2.1%</div>
        </div>
      </div>

      {/* Best Team Card */}
      <div className="card" style={{ background: 'linear-gradient(135deg, #00c853 0%, #00e676 100%)', color: 'white' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <div style={{ fontSize: 48 }}>🏆</div>
          <div>
            <div style={{ fontSize: 14, opacity: 0.9 }}>Лучшая бригада месяца</div>
            <div style={{ fontSize: 24, fontWeight: 700 }}>{bestTeam.name}</div>
            <div style={{ fontSize: 13, opacity: 0.9 }}>{bestTeam.leader} • {bestTeam.members} человек</div>
          </div>
          <div style={{ marginLeft: 'auto', textAlign: 'right' }}>
            <div style={{ fontSize: 32, fontWeight: 700 }}>{bestTeam.efficiency}%</div>
            <div style={{ fontSize: 12, opacity: 0.9 }}>эффективность</div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="tabs">
        <button className={`tab ${activeTab === 'employees' ? 'active' : ''}`} onClick={() => setActiveTab('employees')}>👥 Сотрудники</button>
        <button className={`tab ${activeTab === 'teams' ? 'active' : ''}`} onClick={() => setActiveTab('teams')}>🏭 Бригады</button>
        <button className={`tab ${activeTab === 'chart' ? 'active' : ''}`} onClick={() => setActiveTab('chart')}>📊 График</button>
        <button className={`tab ${activeTab === 'rating' ? 'active' : ''}`} onClick={() => setActiveTab('rating')}>🏆 Рейтинг</button>
      </div>

      {activeTab === 'employees' && (
        <>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
            <div style={{ fontSize: 14, color: '#94a3b8' }}>
              Всего: {employeeList.length} сотрудников
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <button className="btn btn-secondary" onClick={() => exportEmployees(employeeList)}>
                📊 Экспорт
              </button>
              <button className="btn btn-primary" onClick={handleAddEmployee}>
                + Добавить
              </button>
            </div>
          </div>

          <div className="card">
            {employeeList.map((employee) => (
              <div 
                key={employee.id}
                style={{ 
                  padding: '16px 0',
                  borderBottom: employeeList.indexOf(employee) < employeeList.length - 1 ? '1px solid rgba(255,255,255,0.05)' : 'none'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
                  <div style={{ 
                    width: 44, 
                    height: 44, 
                    borderRadius: '50%', 
                    background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'white',
                    fontWeight: 700,
                    fontSize: 16
                  }}>
                    {employee.name.split(' ')[0][0]}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 600, fontSize: 15, color: 'white' }}>{employee.name}</div>
                    <div style={{ fontSize: 13, color: '#94a3b8' }}>{employee.position} • {employee.team}</div>
                  </div>
                  <span className={`badge ${
                    employee.status === 'active' ? 'badge-success' : 
                    employee.status === 'on-vacation' ? 'badge-warning' : 
                    employee.status === 'on-sick-leave' ? 'badge-danger' : 'badge-secondary'
                  }`}>
                    {employee.status === 'active' ? 'Активен' :
                     employee.status === 'on-vacation' ? 'Отпуск' :
                     employee.status === 'on-sick-leave' ? 'Больничный' : 'Уволен'}
                  </span>
                </div>
                <div className="order-details" style={{ marginBottom: 12 }}>
                  <div className="order-detail">
                    <span className="detail-label">Телефон</span>
                    <span className="detail-value">{employee.phone || '-'}</span>
                  </div>
                  <div className="order-detail">
                    <span className="detail-label">Email</span>
                    <span className="detail-value">{employee.email || '-'}</span>
                  </div>
                  <div className="order-detail">
                    <span className="detail-label">Зарплата</span>
                    <span className="detail-value">{formatMoney(employee.salary)}</span>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 8 }}>
                  <button 
                    className="btn btn-secondary" 
                    style={{ fontSize: 12, padding: '6px 12px' }}
                    onClick={() => employee.id && handleEditEmployee(employee)}
                  >
                    ✏️ Изменить
                  </button>
                  <button 
                    className="btn btn-danger" 
                    style={{ fontSize: 12, padding: '6px 12px' }}
                    onClick={() => employee.id && handleDeleteEmployee(employee.id)}
                  >
                    🗑️ Удалить
                  </button>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {activeTab === 'teams' && (
        <>
          {/* Teams List */}
          {teams.map((team) => (
            <div 
              key={team.id} 
              className="team-card"
              onClick={() => setSelectedTeam(selectedTeam === team.id ? null : team.id)}
              style={{ cursor: 'pointer' }}
            >
              <div className="team-avatar">{team.name.split(' ')[1]}</div>
              <div className="team-info">
                <div className="team-name">{team.name}</div>
                <div className="team-stats">{team.leader} • {team.members} чел.</div>
              </div>
              <div className="team-rating">
                <div className="rating-value" style={{ color: team.efficiency >= 95 ? '#00c853' : team.efficiency >= 90 ? '#ff9100' : '#ff1744' }}>
                  {team.efficiency}%
                </div>
                <div className="rating-label">эффективность</div>
              </div>
            </div>
          ))}

          {/* Expanded Team Details */}
          {selectedTeam && (
            <div className="card" style={{ animation: 'fadeIn 0.3s ease' }}>
              <div className="card-header">
                <span className="card-title">{teams.find(t => t.id === selectedTeam)?.name}</span>
                <span className="badge badge-success">Подробнее</span>
              </div>
              {teams.filter(t => t.id === selectedTeam).map(team => (
                <div key={team.id}>
                  <div className="order-details">
                    <div className="order-detail">
                      <span className="detail-label">Выполнение нормы</span>
                      <span className="detail-value" style={{ color: team.norm >= 100 ? '#00c853' : '#ff9100' }}>{team.norm}%</span>
                    </div>
                    <div className="order-detail">
                      <span className="detail-label">Выполнено заказов</span>
                      <span className="detail-value">{team.completed}</span>
                    </div>
                    <div className="order-detail">
                      <span className="detail-label">Брак</span>
                      <span className="detail-value" style={{ color: team.defect > 1.5 ? '#ff1744' : team.defect > 1 ? '#ff9100' : '#00c853' }}>{team.defect}%</span>
                    </div>
                    <div className="order-detail">
                      <span className="detail-label">ФОТ бригады</span>
                      <span className="detail-value">{formatMoney(team.members * 35000)}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </>
      )}

      {activeTab === 'chart' && (
        <div className="card">
          <div className="card-header">
            <span className="card-title">Эффективность бригад</span>
          </div>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={chartData} layout="vertical">
                <XAxis type="number" domain={[0, 100]} axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6b7280' }} />
                <YAxis type="category" dataKey="team" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6b7280' }} width={40} />
                <Tooltip formatter={(value: number) => `${value}%`} contentStyle={{ borderRadius: 8, border: 'none', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }} />
                <Bar dataKey="efficiency" radius={[0, 4, 4, 0]} name="Эффективность">
                  {chartData.map((entry, index) => (
                    <Bar key={index} dataKey="efficiency" fill={entry.efficiency >= 95 ? '#00c853' : entry.efficiency >= 90 ? '#ff9100' : '#ff1744'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      <Modal
        isOpen={showModal}
        onClose={() => {
          setShowModal(false);
          setEditingEmployee(null);
        }}
        title={editingEmployee ? '✏️ Редактировать сотрудника' : '➕ Добавить сотрудника'}
      >
        <EmployeeForm
          initialData={editingEmployee || undefined}
          onSubmit={handleSubmitEmployee}
          onCancel={() => {
            setShowModal(false);
            setEditingEmployee(null);
          }}
          isEdit={!!editingEmployee}
        />
      </Modal>
    </div>
  );
};

export default Personnel;