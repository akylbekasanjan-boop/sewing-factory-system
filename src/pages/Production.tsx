import React, { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import Modal from '../components/Modal';
import OrderForm, { OrderFormData } from '../components/OrderForm';
import { exportOrders } from '../utils/export';

const orders = [
  { id: 'З-2024-001', client: 'ООО "Мода"', model: 'Куртка', quantity: 150, status: 'sewing', progress: 65, plan: '15.01', fact: '16.01', cost: 450000, defect: 1.2 },
  { id: 'З-2024-002', client: 'ИП Петров', model: 'Брюки', quantity: 200, status: 'cutting', progress: 20, plan: '18.01', fact: '18.01', cost: 280000, defect: 0 },
  { id: 'З-2024-003', client: 'ТК "Стиль"', model: 'Пальто', quantity: 80, status: 'qc', progress: 90, plan: '20.01', fact: '19.01', cost: 620000, defect: 2.5 },
  { id: 'З-2024-004', client: 'ООО "Вектор"', model: 'Рубашки', quantity: 300, status: 'sewing', progress: 45, plan: '22.01', fact: '23.01', cost: 390000, defect: 0.8 },
  { id: 'З-2024-005', client: 'ИП Сидоров', model: 'Юбки', quantity: 120, status: 'cutting', progress: 10, plan: '25.01', fact: '-', cost: 180000, defect: 0 },
  { id: 'З-2024-006', client: 'ТД "Люкс"', model: 'Костюмы', quantity: 50, status: 'completed', progress: 100, plan: '10.01', fact: '09.01', cost: 750000, defect: 1.8 },
];

const workshops = [
  { name: 'Раскрой', load: 65, orders: 4, bottleneck: false },
  { name: 'Пошив', load: 92, orders: 8, bottleneck: true },
  { name: 'ОТК', load: 45, orders: 3, bottleneck: false },
];

const chartData = [
  { day: 'Пн', completed: 45, plan: 50 },
  { day: 'Вт', completed: 52, plan: 50 },
  { day: 'Ср', completed: 38, plan: 50 },
  { day: 'Чт', completed: 61, plan: 55 },
  { day: 'Пт', completed: 55, plan: 55 },
  { day: 'Сб', completed: 30, plan: 30 },
];

const Production: React.FC = () => {
  const [activeTab, setActiveTab] = useState('orders');
  const [animated, setAnimated] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [editingOrder, setEditingOrder] = useState<OrderFormData | null>(null);

  const initialOrders = [
    { id: 'З-2024-001', client: 'ООО "Мода"', model: 'Куртка', quantity: 150, status: 'sewing' as const, progress: 65, plan: '15.01', fact: '16.01', cost: 450000, defect: 1.2 },
    { id: 'З-2024-002', client: 'ИП Петров', model: 'Брюки', quantity: 200, status: 'cutting' as const, progress: 20, plan: '18.01', fact: '18.01', cost: 280000, defect: 0 },
    { id: 'З-2024-003', client: 'ТК "Стиль"', model: 'Пальто', quantity: 80, status: 'qc' as const, progress: 90, plan: '20.01', fact: '19.01', cost: 620000, defect: 2.5 },
    { id: 'З-2024-004', client: 'ООО "Вектор"', model: 'Рубашки', quantity: 300, status: 'sewing' as const, progress: 45, plan: '22.01', fact: '23.01', cost: 390000, defect: 0.8 },
    { id: 'З-2024-005', client: 'ИП Сидоров', model: 'Юбки', quantity: 120, status: 'cutting' as const, progress: 10, plan: '25.01', fact: '-', cost: 180000, defect: 0 },
    { id: 'З-2024-006', client: 'ТД "Люкс"', model: 'Костюмы', quantity: 50, status: 'completed' as const, progress: 100, plan: '10.01', fact: '09.01', cost: 750000, defect: 1.8 },
  ];

  const [orders, setOrders] = useState(initialOrders);

  const handleAddOrder = () => {
    setEditingOrder(null);
    setShowModal(true);
  };

  const handleEditOrder = (orderId: string) => {
    const order = orders.find(o => o.id === orderId);
    if (order) {
      setEditingOrder({
        id: order.id,
        client: order.client,
        model: order.model,
        quantity: order.quantity,
        deadline: order.plan,
        status: order.status,
        cost: order.cost
      });
      setShowModal(true);
    }
  };

  const handleSubmitOrder = (data: OrderFormData) => {
    if (editingOrder) {
      const progress = editingOrder.progress || 
        data.status === 'completed' ? 100 :
        data.status === 'qc' ? 90 :
        data.status === 'sewing' ? 50 :
        data.status === 'cutting' ? 15 : 0;

      setOrders(prev => prev.map(order => 
        order.id === editingOrder.id ? {
          ...order,
          client: data.client,
          model: data.model,
          quantity: data.quantity,
          plan: data.deadline,
          status: data.status,
          cost: data.cost,
          progress
        } : order
      ));
    } else {
      const newOrder = {
        id: `З-2024-${String(orders.length + 1).padStart(3, '0')}`,
        client: data.client,
        model: data.model,
        quantity: data.quantity,
        status: data.status,
        progress: data.status === 'completed' ? 100 :
                  data.status === 'qc' ? 90 :
                  data.status === 'sewing' ? 50 :
                  data.status === 'cutting' ? 15 : 0,
        plan: data.deadline,
        fact: '-',
        cost: data.cost,
        defect: 0
      };
      setOrders(prev => [...prev, newOrder]);
    }
    setShowModal(false);
    setEditingOrder(null);
  };

  const handleDeleteOrder = (orderId: string) => {
    if (confirm('Вы уверены, что хотите удалить заказ?')) {
      setOrders(prev => prev.filter(order => order.id !== orderId));
    }
  };

  const handleUpdateStatus = (orderId: string, status: string, progress: number) => {
    setOrders(prev => prev.map(order => 
      order.id === orderId 
        ? { ...order, status: status as any, progress }
        : order
    ));
  };

  useEffect(() => {
    setAnimated(true);
  }, []);

  const formatMoney = (value: number) => {
    return new Intl.NumberFormat('ru-RU', { style: 'currency', currency: 'RUB', maximumFractionDigits: 0 }).format(value);
  };

  const getStatusClass = (status: string) => {
    switch (status) {
      case 'cutting': return 'status-cutting';
      case 'sewing': return 'status-sewing';
      case 'qc': return 'status-qc';
      case 'completed': return 'status-completed';
      default: return '';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'cutting': return 'Раскрой';
      case 'sewing': return 'Пошив';
      case 'qc': return 'ОТК';
      case 'completed': return 'Готов';
      default: return status;
    }
  };

  return (
    <div style={{ opacity: animated ? 1 : 0, transition: 'opacity 0.5s ease' }}>
      {/* Workshop Load */}
      <div className="section-title">🏭 Загруженность цехов</div>
      <div className="stats-grid">
        {workshops.map((ws, index) => (
          <div 
            key={ws.name} 
            className="stat-card" 
            style={{ 
              borderLeft: ws.bottleneck ? '4px solid #ef4444' : '4px solid #22c55e',
              opacity: animated ? 1 : 0,
              transform: animated ? 'translateY(0)' : 'translateY(20px)',
              transition: `all 0.4s ease ${index * 0.1}s`
            }}
          >
            <div className="stat-label">{ws.name}</div>
            <div className="stat-value" style={{ 
              color: ws.load > 85 ? '#ef4444' : ws.load > 70 ? '#f59e0b' : '#22c55e',
              transition: 'color 0.3s ease'
            }}>
              {ws.load}%
            </div>
            <div style={{ fontSize: 12, color: '#94a3b8' }}>{ws.orders} заказов</div>
            {ws.bottleneck && (
              <span className="badge badge-danger" style={{ marginTop: 8, animation: 'pulse 2s infinite' }}>
                ⚠️ Узкое место
              </span>
            )}
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="tabs">
        {[
          { id: 'orders', label: '📋 Заказы' },
          { id: 'chart', label: '📊 График' },
          { id: 'bottlenecks', label: '⚠️ Проблемы' },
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

      {activeTab === 'orders' && (
        <>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
            <div style={{ fontSize: 14, color: '#94a3b8' }}>
              Всего: {orders.length} заказов
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <button className="btn btn-secondary" onClick={() => exportOrders(orders)}>
                📊 Экспорт
              </button>
              <button className="btn btn-primary" onClick={handleAddOrder}>
                + Создать заказ
              </button>
            </div>
          </div>

          {orders.map((order, index) => (
            <div 
              key={order.id} 
              className="order-item"
              style={{
                opacity: animated ? 1 : 0,
                transform: animated ? 'translateX(0)' : 'translateX(-20px)',
                transition: `all 0.4s ease ${0.3 + index * 0.1}s`
              }}
            >
              <div className="order-header">
                <span className="order-number">{order.id}</span>
                <span className={`order-status ${getStatusClass(order.status)}`}>{getStatusText(order.status)}</span>
              </div>
              <div style={{ fontSize: 15, fontWeight: 600, marginBottom: 4, color: 'white' }}>{order.model}</div>
              <div style={{ fontSize: 13, color: '#94a3b8', marginBottom: 14 }}>{order.client} • {order.quantity} ед.</div>
              
              <div className="order-details">
                <div className="order-detail">
                  <span className="detail-label">Себестоимость</span>
                  <span className="detail-value">{formatMoney(order.cost)}</span>
                </div>
                <div className="order-detail">
                  <span className="detail-label">Брак</span>
                  <span className="detail-value" style={{ 
                    color: order.defect > 2 ? '#ef4444' : order.defect > 1 ? '#f59e0b' : '#22c55e' 
                  }}>{order.defect}%</span>
                </div>
                <div className="order-detail">
                  <span className="detail-label">План</span>
                  <span className="detail-value">{order.plan}</span>
                </div>
                <div className="order-detail">
                  <span className="detail-label">Факт</span>
                  <span className="detail-value" style={{ 
                    color: order.fact > order.plan ? '#ef4444' : '#22c55e' 
                  }}>{order.fact}</span>
                </div>
              </div>
              
              <div style={{ marginTop: 14 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 6 }}>
                  <span style={{ color: '#94a3b8' }}>Готовность</span>
                  <span style={{ fontWeight: 600, color: '#818cf8' }}>{order.progress}%</span>
                </div>
                <div className="progress-bar">
                  <div
                    className={`progress-fill ${order.progress === 100 ? 'success' : order.progress > 50 ? 'primary' : 'warning'}`}
                    style={{ width: `${order.progress}%` }}
                  />
                </div>
              </div>
              <div style={{ display: 'flex', gap: 8, marginTop: 14 }}>
                <button
                  className="btn btn-secondary"
                  style={{ fontSize: 12, padding: '6px 12px', flex: 1 }}
                  onClick={() => handleEditOrder(order.id)}
                >
                  ✏️ Изменить
                </button>
                <button
                  className="btn btn-danger"
                  style={{ fontSize: 12, padding: '6px 12px', flex: 1 }}
                  onClick={() => handleDeleteOrder(order.id)}
                >
                  🗑️ Удалить
                </button>
              </div>
            </div>
          ))}
        </>
      )}

      {activeTab === 'chart' && (
        <div 
          className="card"
          style={{
            opacity: animated ? 1 : 0,
            transform: animated ? 'translateY(0)' : 'translateY(20px)',
            transition: 'all 0.5s ease 0.5s'
          }}
        >
          <div className="card-header">
            <span className="card-title">📊 План vs Факт (ед.)</span>
          </div>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height={240}>
              <BarChart data={chartData}>
                <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} />
                <Tooltip 
                  contentStyle={{ 
                    borderRadius: 12, 
                    border: 'none', 
                    background: '#1e293b',
                    boxShadow: '0 4px 20px rgba(0,0,0,0.3)'
                  }} 
                />
                <defs>
                  <linearGradient id="planGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#334155" />
                    <stop offset="100%" stopColor="#1e293b" />
                  </linearGradient>
                </defs>
                <Bar dataKey="plan" fill="url(#planGradient)" radius={[4, 4, 0, 0]} name="План" />
                <Bar dataKey="completed" fill="#6366f1" radius={[4, 4, 0, 0]} name="Факт" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {activeTab === 'bottlenecks' && (
        <div 
          className="card"
          style={{
            opacity: animated ? 1 : 0,
            transform: animated ? 'translateY(0)' : 'translateY(20px)',
            transition: 'all 0.5s ease 0.5s'
          }}
        >
          <div className="card-header">
            <span className="card-title">⚠️ Узкие места производства</span>
          </div>
          
          <div style={{ 
            padding: 16, 
            background: 'rgba(239, 68, 68, 0.1)', 
            borderRadius: 12, 
            marginBottom: 16,
            border: '1px solid rgba(239, 68, 68, 0.2)'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
              <span style={{ fontWeight: 600 }}>Цех пошива</span>
              <span className="badge badge-danger">Загрузка 92%</span>
            </div>
            <div style={{ fontSize: 13, color: '#94a3b8' }}>
              Критическая загрузка. Рекомендуется добавить 2 швей.
            </div>
          </div>
          
          <div style={{ 
            padding: 16, 
            background: 'rgba(245, 158, 11, 0.1)', 
            borderRadius: 12, 
            marginBottom: 16,
            border: '1px solid rgba(245, 158, 11, 0.2)'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
              <span style={{ fontWeight: 600 }}>Склад материалов</span>
              <span className="badge badge-warning">Дефицит ткани</span>
            </div>
            <div style={{ fontSize: 13, color: '#94a3b8' }}>
              Заканчивается ткань: хлопок, трикотаж. Срок поставки 3 дня.
            </div>
          </div>
          
          <div style={{ 
            padding: 16, 
            background: 'rgba(34, 197, 94, 0.1)', 
            borderRadius: 12,
            border: '1px solid rgba(34, 197, 94, 0.2)'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
              <span style={{ fontWeight: 600 }}>ОТК</span>
              <span className="badge badge-success">Норма</span>
            </div>
            <div style={{ fontSize: 13, color: '#94a3b8' }}>
              Очередь на проверку 15 минут. В штате.
            </div>
          </div>
        </div>
      )}

      <Modal
        isOpen={showModal}
        onClose={() => {
          setShowModal(false);
          setEditingOrder(null);
        }}
        title={editingOrder ? '✏️ Редактировать заказ' : '➕ Создать новый заказ'}
      >
        <OrderForm
          initialData={editingOrder || undefined}
          onSubmit={handleSubmitOrder}
          onCancel={() => {
            setShowModal(false);
            setEditingOrder(null);
          }}
          isEdit={!!editingOrder}
        />
      </Modal>
    </div>
  );
};

export default Production;