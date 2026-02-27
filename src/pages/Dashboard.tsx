import React, { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { useDashboard } from '../hooks/useDashboard';
import { printReport } from '../utils/export';

const revenueData = [
  { month: 'Янв', value: 1200000 },
  { month: 'Фев', value: 1450000 },
  { month: 'Мар', value: 1380000 },
  { month: 'Апр', value: 1620000 },
  { month: 'Май', value: 1750000 },
  { month: 'Июн', value: 1890000 },
];

const productionData = [
  { name: 'Раскрой', value: 25, color: '#60a5fa' },
  { name: 'Пошив', value: 55, color: '#fb923c' },
  { name: 'ОТК', value: 20, color: '#4ade80' },
];

const recentOrders = [
  { id: 'З-2024-001', client: 'ООО "Мода"', status: 'Пошив', progress: 65 },
  { id: 'З-2024-002', client: 'ИП Петров', status: 'Раскрой', progress: 20 },
  { id: 'З-2024-003', client: 'ТК "Стиль"', status: 'ОТК', progress: 90 },
];

const Dashboard: React.FC = () => {
  const [animated, setAnimated] = useState(false);
  const [lastUpdate] = useState(new Date());
  const { stats, activities, productionData, loading, refreshData } = useDashboard();

  useEffect(() => {
    setAnimated(true);
  }, []);

  const formatMoney = (value: number | string) => {
    const numValue = typeof value === 'string' ? parseFloat(value.replace(/[^\d.-]/g, '')) : value;
    return new Intl.NumberFormat('ru-KZ', {
      style: 'currency',
      currency: 'KZT',
      maximumFractionDigits: 0,
    }).format(numValue);
  };

  const productionOverTimeData = productionData.map(d => ({
    ...d,
    total: d.completed + d.inProgress
  }));

  return (
    <div style={{ opacity: animated ? 1 : 0, transition: 'opacity 0.5s ease' }}>
      {/* KPI Cards */}
      <div className="stats-grid">
        {stats.map((stat, index) => (
          <div
            key={index}
            className="stat-card"
            style={{
              animationDelay: `${index * 0.1}s`,
              opacity: animated ? 1 : 0,
              transform: animated ? 'translateY(0)' : 'translateY(20px)',
              transition: `all 0.5s cubic-bezier(0.4, 0, 0.2, 1) ${index * 0.1}s`
            }}
          >
            <div className="stat-label">{stat.title}</div>
            <div className="stat-value" style={{ color: stat.trend === 'up' ? '#4ade80' : '#f87171' }}>
              {typeof stat.value === 'number' && stat.value > 1000
                ? formatMoney(stat.value)
                : stat.value}
            </div>
            <div className={`stat-change ${stat.trend === 'up' ? 'up' : 'down'}`}>
              {stat.trend === 'up' ? '↑' : '↓'} {Math.abs(stat.change)}% к прошлому месяцу
            </div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="quick-actions">
        {[
          { icon: '📈', label: 'Отчёт' },
          { icon: '📋', label: 'Заказы' },
          { icon: '👥', label: 'Бригады' },
          { icon: '📦', label: 'Склад' },
        ].map((action, index) => (
          <button 
            key={index} 
            className="action-btn"
            style={{
              opacity: animated ? 1 : 0,
              transform: animated ? 'translateY(0)' : 'translateY(20px)',
              transition: `all 0.4s ease ${0.4 + index * 0.1}s`
            }}
          >
            <span className="action-icon">{action.icon}</span>
            <span className="action-label">{action.label}</span>
          </button>
        ))}
      </div>

      {/* Revenue Chart */}
      <div
        className="card"
        style={{
          opacity: animated ? 1 : 0,
          transform: animated ? 'translateY(0)' : 'translateY(20px)',
          transition: 'all 0.5s ease 0.5s'
        }}
      >
        <div className="card-header">
          <span className="card-title">📊 Динамика производства</span>
          <div style={{ display: 'flex', gap: 8 }}>
            <button className="refresh-btn" onClick={refreshData}>
              <span>{loading ? '⏳' : '🔄'}</span> Обновить
            </button>
            <button className="refresh-btn" onClick={printReport}>
              <span>📄</span> Печать
            </button>
          </div>
        </div>
        <div className="chart-container">
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={productionOverTimeData}>
              <defs>
                <linearGradient id="colorCompleted" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#4ade80" />
                  <stop offset="100%" stopColor="#22c55e" />
                </linearGradient>
              </defs>
              <XAxis
                dataKey="month"
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 12, fill: '#94a3b8' }}
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 12, fill: '#94a3b8' }}
              />
              <Tooltip
                contentStyle={{
                  borderRadius: 12,
                  border: 'none',
                  background: '#1e293b',
                  boxShadow: '0 4px 20px rgba(0,0,0,0.3)'
                }}
              />
              <Line
                type="monotone"
                dataKey="completed"
                stroke="url(#colorCompleted)"
                strokeWidth={3}
                name="Выполнено"
                dot={{ fill: '#4ade80', strokeWidth: 2, r: 4 }}
                activeDot={{ r: 6, fill: '#4ade80' }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Production Status */}
      <div 
        className="card"
        style={{
          opacity: animated ? 1 : 0,
          transform: animated ? 'translateY(0)' : 'translateY(20px)',
          transition: 'all 0.5s ease 0.6s'
        }}
      >
        <div className="card-header">
          <span className="card-title">🏭 Загруженность производства</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
          <div style={{ width: 110, height: 110 }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie 
                  data={productionData} 
                  innerRadius={30} 
                  outerRadius={50} 
                  dataKey="value"
                  paddingAngle={4}
                >
                  {productionData.map((entry, index) => (
                    <Cell key={index} fill={entry.color} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div style={{ flex: 1 }}>
            {productionData.map((item, idx) => (
              <div 
                key={idx} 
                style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: 10, 
                  marginBottom: 12,
                  opacity: animated ? 1 : 0,
                  transition: `all 0.3s ease ${0.7 + idx * 0.1}s`
                }}
              >
                <div style={{ width: 14, height: 14, borderRadius: 4, background: item.color }} />
                <span style={{ fontSize: 14, color: '#f8fafc' }}>{item.name}</span>
                <span style={{ marginLeft: 'auto', fontWeight: 700, color: item.color }}>{item.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Activities */}
      <div className="section-title">📋 Последние действия</div>
      {activities.map((activity, index) => (
        <div
          key={activity.id}
          className="order-item"
          style={{
            opacity: animated ? 1 : 0,
            transform: animated ? 'translateX(0)' : 'translateX(-20px)',
            transition: `all 0.4s ease ${0.8 + index * 0.1}s`
          }}
        >
          <div className="order-header">
            <span className="order-number">
              {activity.type === 'production' ? '🏭' : activity.type === 'finance' ? '💰' : '👥'}
            </span>
            <span className="order-time">{activity.time}</span>
          </div>
          <div style={{ fontSize: 14, color: '#f8fafc', marginBottom: 8 }}>{activity.message}</div>
        </div>
      ))}

      {/* Best Team */}
      <div 
        className="card"
        style={{
          background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
          opacity: animated ? 1 : 0,
          transform: animated ? 'translateY(0)' : 'translateY(20px)',
          transition: 'all 0.5s ease 1.2s'
        }}
      >
        <div className="card-header">
          <span className="card-title" style={{ color: 'rgba(255,255,255,0.8)' }}>🏆 Лучшая бригада месяца</span>
        </div>
        <div className="team-card" style={{ background: 'transparent', padding: 0, border: 'none' }}>
          <div className="team-avatar" style={{ background: 'white', color: '#6366f1' }}>Б-3</div>
          <div className="team-info">
            <div className="team-name">Бригада №3</div>
            <div className="team-stats">12 сотрудников • 98% качества</div>
          </div>
          <div className="team-rating">
            <div className="rating-value" style={{ color: '#5efc82' }}>97%</div>
            <div className="rating-label">эффективность</div>
          </div>
        </div>
      </div>

      {/* Footer Stats */}
      <div className="stats-grid">
        {[
          { label: 'Активных заказов', value: '24' },
          { label: 'Сотрудников', value: '48' },
          { label: 'ФОТ', value: '420 ₽' },
          { label: 'Брак', value: '1.2%', color: '#4ade80' },
        ].map((stat, index) => (
          <div 
            key={index}
            className="stat-card"
            style={{
              opacity: animated ? 1 : 0,
              transform: animated ? 'translateY(0)' : 'translateY(20px)',
              transition: `all 0.4s ease ${1.3 + index * 0.1}s`
            }}
          >
            <div className="stat-label">{stat.label}</div>
            <div className="stat-value" style={{ color: stat.color || 'white' }}>{stat.value}</div>
          </div>
        ))}
      </div>

      <div className="last-updated">
        🕐 Обновлено: {lastUpdate.toLocaleTimeString('ru-RU')}
      </div>
    </div>
  );
};

export default Dashboard;