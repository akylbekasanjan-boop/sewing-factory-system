import React, { useState, useEffect } from 'react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const cashFlow = [
  { date: '01.01', income: 250000, expense: 180000 },
  { date: '05.01', income: 180000, expense: 220000 },
  { date: '10.01', income: 320000, expense: 150000 },
  { date: '15.01', income: 280000, expense: 290000 },
  { date: '20.01', income: 450000, expense: 320000 },
  { date: '25.01', income: 310000, expense: 195000 },
];

const expenseCategories = [
  { name: 'Материалы', value: 45, color: '#6366f1' },
  { name: 'Зарплата', value: 30, color: '#22c55e' },
  { name: 'Аренда', value: 15, color: '#f59e0b' },
  { name: 'Прочее', value: 10, color: '#64748b' },
];

const ordersProfit = [
  { id: 'З-2024-001', client: 'ООО "Мода"', revenue: 650000, cost: 450000, profit: 200000 },
  { id: 'З-2024-002', client: 'ИП Петров', revenue: 380000, cost: 280000, profit: 100000 },
  { id: 'З-2024-003', client: 'ТК "Стиль"', revenue: 890000, cost: 620000, profit: 270000 },
  { id: 'З-2024-004', client: 'ООО "Вектор"', revenue: 520000, cost: 390000, profit: 130000 },
  { id: 'З-2024-006', client: 'ТД "Люкс"', revenue: 1100000, cost: 750000, profit: 350000 },
];

const Finance: React.FC = () => {
  const [activeTab, setActiveTab] = useState('cashflow');
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    setAnimated(true);
  }, []);

  const formatMoney = (value: number) => {
    return new Intl.NumberFormat('ru-RU', { style: 'currency', currency: 'RUB', maximumFractionDigits: 0 }).format(value);
  };

  const totalIncome = cashFlow.reduce((sum, item) => sum + item.income, 0);
  const totalExpense = cashFlow.reduce((sum, item) => sum + item.expense, 0);
  const balance = totalIncome - totalExpense;

  return (
    <div style={{ opacity: animated ? 1 : 0, transition: 'opacity 0.5s ease' }}>
      {/* Main Finance Stats */}
      <div className="stats-grid">
        {[
          { label: 'Остаток на счёте', value: 2850000, icon: '💳' },
          { label: 'Касса', value: 145000, icon: '💵' },
          { label: 'Дебиторка', value: 420000, icon: '📄', color: '#ef4444' },
          { label: 'Кредиторка', value: 180000, icon: '📋', color: '#f59e0b' },
        ].map((stat, index) => (
          <div 
            key={index}
            className="stat-card"
            style={{
              opacity: animated ? 1 : 0,
              transform: animated ? 'translateY(0)' : 'translateY(20px)',
              transition: `all 0.4s ease ${index * 0.1}s`
            }}
          >
            <div className="stat-label">{stat.icon} {stat.label}</div>
            <div className="stat-value" style={{ color: stat.color || 'white' }}>
              {formatMoney(stat.value)}
            </div>
          </div>
        ))}
      </div>

      {/* Cash Flow Summary */}
      <div 
        className="card"
        style={{ 
          background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
          opacity: animated ? 1 : 0,
          transform: animated ? 'translateY(0)' : 'translateY(20px)',
          transition: 'all 0.5s ease 0.4s'
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 20 }}>
          <div>
            <div style={{ fontSize: 13, opacity: 0.8 }}>📈 Приход</div>
            <div style={{ fontSize: 26, fontWeight: 800 }}>{formatMoney(totalIncome)}</div>
          </div>
          <div>
            <div style={{ fontSize: 13, opacity: 0.8 }}>📉 Расход</div>
            <div style={{ fontSize: 26, fontWeight: 800 }}>{formatMoney(totalExpense)}</div>
          </div>
        </div>
        <div style={{ borderTop: '1px solid rgba(255,255,255,0.2)', paddingTop: 20 }}>
          <div style={{ fontSize: 13, opacity: 0.8 }}>💰 Денежный поток</div>
          <div style={{ fontSize: 32, fontWeight: 800, color: '#5efc82' }}>+{formatMoney(balance)}</div>
        </div>
      </div>

      {/* Tabs */}
      <div className="tabs">
        {[
          { id: 'cashflow', label: '💵 ДДС' },
          { id: 'expenses', label: '📊 Расходы' },
          { id: 'orders', label: '📋 По заказам' },
        ].map((tab) => (
          <button 
            key={tab.id}
            className={`tab ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {activeTab === 'cashflow' && (
        <>
          <div 
            className="card"
            style={{
              opacity: animated ? 1 : 0,
              transform: animated ? 'translateY(0)' : 'translateY(20px)',
              transition: 'all 0.5s ease 0.5s'
            }}
          >
            <div className="card-header">
              <span className="card-title">📈 Движение денежных средств</span>
            </div>
            <div className="chart-container">
              <ResponsiveContainer width="100%" height={220}>
                <AreaChart data={cashFlow}>
                  <defs>
                    <linearGradient id="incomeGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#22c55e" stopOpacity={0.4} />
                      <stop offset="100%" stopColor="#22c55e" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="expenseGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#ef4444" stopOpacity={0.4} />
                      <stop offset="100%" stopColor="#ef4444" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#94a3b8' }} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#94a3b8' }} tickFormatter={(v) => `${v / 1000}к`} />
                  <Tooltip 
                    formatter={(value: number) => formatMoney(value)} 
                    contentStyle={{ 
                      borderRadius: 12, 
                      border: 'none', 
                      background: '#1e293b',
                      boxShadow: '0 4px 20px rgba(0,0,0,0.3)'
                    }} 
                  />
                  <Area type="monotone" dataKey="income" stroke="#22c55e" fill="url(#incomeGradient)" strokeWidth={2} name="Приход" />
                  <Area type="monotone" dataKey="expense" stroke="#ef4444" fill="url(#expenseGradient)" strokeWidth={2} name="Расход" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div 
            className="card"
            style={{
              opacity: animated ? 1 : 0,
              transform: animated ? 'translateY(0)' : 'translateY(20px)',
              transition: 'all 0.5s ease 0.6s'
            }}
          >
            <div className="card-header">
              <span className="card-title">📝 Поступления и списания</span>
            </div>
            {cashFlow.map((item, index) => (
              <div 
                key={index}
                style={{ 
                  padding: '14px 0', 
                  borderBottom: index < cashFlow.length - 1 ? '1px solid rgba(255,255,255,0.05)' : 'none',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center'
                }}
              >
                <span style={{ fontSize: 14, color: '#94a3b8' }}>{item.date}</span>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ color: '#22c55e', fontWeight: 700, fontSize: 14 }}>+{formatMoney(item.income)}</div>
                  <div style={{ color: '#ef4444', fontWeight: 700, fontSize: 14 }}>-{formatMoney(item.expense)}</div>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {activeTab === 'expenses' && (
        <>
          <div 
            className="card"
            style={{
              opacity: animated ? 1 : 0,
              transform: animated ? 'translateY(0)' : 'translateY(20px)',
              transition: 'all 0.5s ease 0.5s'
            }}
          >
            <div className="card-header">
              <span className="card-title">🥧 Расходы по категориям</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
              <div style={{ width: 130, height: 130 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie 
                      data={expenseCategories} 
                      innerRadius={40} 
                      outerRadius={60} 
                      dataKey="value"
                      paddingAngle={3}
                    >
                      {expenseCategories.map((entry, index) => (
                        <Cell key={index} fill={entry.color} />
                      ))}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div style={{ flex: 1 }}>
                {expenseCategories.map((item, idx) => (
                  <div 
                    key={item.name} 
                    style={{ 
                      display: 'flex', 
                      alignItems: 'center', 
                      gap: 10, 
                      marginBottom: 14 
                    }}
                  >
                    <div style={{ width: 14, height: 14, borderRadius: 4, background: item.color }} />
                    <span style={{ fontSize: 14, flex: 1 }}>{item.name}</span>
                    <span style={{ fontWeight: 700, color: item.color }}>{item.value}%</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div 
            className="card"
            style={{
              opacity: animated ? 1 : 0,
              transform: animated ? 'translateY(0)' : 'translateY(20px)',
              transition: 'all 0.5s ease 0.6s'
            }}
          >
            <div className="card-header">
              <span className="card-title">💸 Расходы за месяц: {formatMoney(totalExpense)}</span>
            </div>
            {[
              { name: 'Материалы', value: 630000, color: '#6366f1' },
              { name: 'Заработная плата', value: 420000, color: '#22c55e' },
              { name: 'Аренда', value: 210000, color: '#f59e0b' },
              { name: 'Электричество', value: 85000, color: '#94a3b8' },
              { name: 'Инструменты', value: 45000, color: '#94a3b8' },
              { name: 'Прочее', value: 55000, color: '#94a3b8' },
            ].map((item, index) => (
              <div 
                key={item.name}
                className="finance-row"
                style={{
                  opacity: animated ? 1 : 0,
                  transition: `all 0.3s ease ${0.7 + index * 0.05}s`
                }}
              >
                <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <div style={{ width: 8, height: 8, borderRadius: '50%', background: item.color }} />
                  {item.name}
                </span>
                <span className="finance-value" style={{ color: item.color }}>{formatMoney(item.value)}</span>
              </div>
            ))}
          </div>
        </>
      )}

      {activeTab === 'orders' && (
        <div 
          className="card"
          style={{
            opacity: animated ? 1 : 0,
            transform: animated ? 'translateY(0)' : 'translateY(20px)',
            transition: 'all 0.5s ease 0.5s'
          }}
        >
          <div className="card-header">
            <span className="card-title">💼 Прибыль по заказам</span>
          </div>
          {ordersProfit.map((order, index) => (
            <div 
              key={order.id}
              style={{ 
                padding: '16px 0', 
                borderBottom: index < ordersProfit.length - 1 ? '1px solid rgba(255,255,255,0.05)' : 'none',
                opacity: animated ? 1 : 0,
                transform: animated ? 'translateX(0)' : 'translateX(-20px)',
                transition: `all 0.4s ease ${0.5 + index * 0.1}s`
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                <span style={{ fontWeight: 700, color: '#818cf8' }}>{order.id}</span>
                <span style={{ color: '#22c55e', fontWeight: 700 }}>+{formatMoney(order.profit)}</span>
              </div>
              <div style={{ fontSize: 13, color: '#94a3b8', marginBottom: 6 }}>{order.client}</div>
              <div style={{ fontSize: 12, color: '#64748b' }}>
                Выручка: {formatMoney(order.revenue)} | Себестоимость: {formatMoney(order.cost)}
              </div>
            </div>
          ))}
          <div style={{ padding: '20px 0', borderTop: '2px solid #6366f1', marginTop: 8 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 18 }}>
              <span style={{ fontWeight: 700 }}>Итого прибыль</span>
              <span style={{ fontWeight: 700, color: '#22c55e' }}>
                {formatMoney(ordersProfit.reduce((s, o) => s + o.profit, 0))}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Finance;