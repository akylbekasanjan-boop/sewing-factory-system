import React, { useState } from 'react';
import { View, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Card, StatCard, SectionTitle, OrderItem, formatMoney } from '../components/common';

const WORKSHOPS = [
  { id: 1, name: 'Раскрой', load: 65, orders: 4, bottleneck: false, icon: '✂️' },
  { id: 2, name: 'Пошив', load: 92, orders: 8, bottleneck: true, icon: '🧵' },
  { id: 3, name: 'ОТК', load: 45, orders: 3, bottleneck: false, icon: '✅' },
];

const ORDERS = [
  { 
    id: 'З-2024-001', 
    client: 'ООО "Мода"', 
    model: 'Куртка мужская', 
    quantity: 150, 
    status: 'sewing', 
    statusText: 'Пошив', 
    progress: 65, 
    plan: '15.01',
    fact: '16.01',
    cost: 450000,
    defect: 1.2 
  },
  { 
    id: 'З-2024-002', 
    client: 'ИП Петров', 
    model: 'Брюки женские', 
    quantity: 200, 
    status: 'cutting', 
    statusText: 'Раскрой', 
    progress: 20, 
    plan: '18.01',
    fact: '18.01',
    cost: 280000,
    defect: 0 
  },
  { 
    id: 'З-2024-003', 
    client: 'ТК "Стиль"', 
    model: 'Пальто женское', 
    quantity: 80, 
    status: 'qc', 
    statusText: 'ОТК', 
    progress: 90, 
    plan: '20.01',
    fact: '19.01',
    cost: 620000,
    defect: 2.5 
  },
  { 
    id: 'З-2024-004', 
    client: 'ООО "Вектор"', 
    model: 'Рубашки casual', 
    quantity: 300, 
    status: 'sewing', 
    statusText: 'Пошив', 
    progress: 45, 
    plan: '22.01',
    fact: '23.01',
    cost: 390000,
    defect: 0.8 
  },
];

const PROBLEMS = [
  { id: 1, title: 'Цех пошива', severity: 'critical', description: 'Критическая загрузка. Нужно добавить 2 швей.' },
  { id: 2, title: 'Склад материалов', severity: 'warning', description: 'Заканчивается ткань: хлопок, трикотаж. Срок 3 дня.' },
  { id: 3, title: 'ОТК', severity: 'info', description: 'Очередь на проверку ~15 минут. В норме.' },
];

export default function ProductionScreen() {
  const [activeTab, setActiveTab] = useState<'orders' | 'workshops' | 'problems'>('orders');

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical': return '#ef4444';
      case 'warning': return '#f59e0b';
      case 'info': return '#22c55e';
      default: return '#64748b';
    }
  };

  const getSeverityLabel = (severity: string) => {
    switch (severity) {
      case 'critical': return '⚠️ Крит';
      case 'warning': return '⚡ Вним';
      case 'info': return '✓ OK';
      default: return '';
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>🏭 Производство</Text>
          <Text style={styles.headerSubtitle}>Управление заказами и цехами</Text>
        </View>

        {/* Tabs */}
        <View style={styles.tabs}>
          {[
            { id: 'orders', label: '📋 Заказы' },
            { id: 'workshops', label: '⚙️ Цеха' },
            { id: 'problems', label: '⚠️ Проблемы' },
          ].map((tab) => (
            <TouchableOpacity
              key={tab.id as any}
              style={[styles.tab, activeTab === tab.id && styles.tabActive]}
              onPress={() => setActiveTab(tab.id as any)}
            >
              <Text style={[styles.tabText, activeTab === tab.id && styles.tabTextActive]}>
                {tab.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {activeTab === 'orders' && (
          <>
            {/* Orders Stats */}
            <View style={styles.statsGrid}>
              <StatCard label="Всего заказов" value="6" icon="📦" />
              <StatCard label="В работе" value="4" icon="⏳" />
              <StatCard label="Завершено" value="2" icon="✅" />
              <StatCard label="В очереди" value="0" icon="⏸️" />
            </View>

            <SectionTitle>📋 Все заказы</SectionTitle>
            {ORDERS.map((order, index) => (
              <OrderItem key={index} order={order} />
            ))}
          </>
        )}

        {activeTab === 'workshops' && (
          <>
            <SectionTitle>⚙️ Загрузка цехов</SectionTitle>
            {WORKSHOPS.map((ws) => (
              <Card
                key={ws.id}
                style={[
                  styles.workshopCard,
                  ws.bottleneck && { borderLeftColor: '#ef4444', borderLeftWidth: 4 }
                ]}
              >
                <View style={styles.workshopHeader}>
                  <View style={styles.workshopHeaderLeft}>
                    <Text style={styles.workshopIcon}>{ws.icon}</Text>
                    <View>
                      <Text style={styles.workshopName}>{ws.name}</Text>
                      <Text style={styles.workshopOrders}>{ws.orders} заказов</Text>
                    </View>
                  </View>
                  <View style={styles.workshopLoad}>
                    <Text style={[
                      styles.workshopLoadValue, 
                      { color: ws.load > 85 ? '#ef4444' : ws.load > 70 ? '#f59e0b' : '#22c55e' }
                    ]}>
                      {ws.load}%
                    </Text>
                  </View>
                </View>
                <View style={styles.workshopProgress}>
                  <View style={[
                    styles.workshopProgressBar,
                    { width: `${ws.load}%`, backgroundColor: ws.load > 85 ? '#ef4444' : ws.load > 70 ? '#f59e0b' : '#22c55e' }
                  ]} />
                </View>
                {ws.bottleneck && (
                  <View style={styles.bottleneckBadge}>
                    <Text style={styles.bottleneckText}>⚠️ Узкое место!</Text>
                  </View>
                )}
              </Card>
            ))}
          </>
        )}

        {activeTab === 'problems' && (
          <>
            <SectionTitle>⚠️ Проблемные места</SectionTitle>
            {PROBLEMS.map((problem) => (
              <Card 
                key={problem.id} 
                style={[styles.problemCard, { borderLeftColor: getSeverityColor(problem.severity), borderLeftWidth: 4 }]}
              >
                <View style={styles.problemHeader}>
                  <Text style={styles.problemTitle}>{problem.title}</Text>
                  <View style={[styles.problemBadge, { backgroundColor: getSeverityColor(problem.severity) }]}>
                    <Text style={styles.problemBadgeText}>{getSeverityLabel(problem.severity)}</Text>
                  </View>
                </View>
                <Text style={styles.problemDescription}>{problem.description}</Text>
              </Card>
            ))}
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f172a',
  },
  scrollView: {
    flex: 1,
    padding: 16,
  },
  header: {
    marginBottom: 20,
  },
  headerTitle: {
    color: '#ffffff',
    fontSize: 28,
    fontWeight: 'bold',
  },
  headerSubtitle: {
    color: '#64748b',
    fontSize: 14,
    marginTop: 4,
  },
  tabs: {
    flexDirection: 'row',
    marginBottom: 20,
    backgroundColor: '#1e293b',
    borderRadius: 12,
    padding: 4,
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    borderRadius: 8,
  },
  tabActive: {
    backgroundColor: '#6366f1',
  },
  tabText: {
    color: '#94a3b8',
    fontSize: 13,
    fontWeight: '600',
  },
  tabTextActive: {
    color: '#ffffff',
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -6,
    marginBottom: 16,
  },
  workshopCard: {
    marginBottom: 12,
    backgroundColor: '#1e293b',
    borderLeftWidth: 0,
  },
  workshopHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  workshopHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  workshopIcon: {
    fontSize: 28,
    marginRight: 12,
  },
  workshopName: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  workshopOrders: {
    color: '#94a3b8',
    fontSize: 12,
    marginTop: 2,
  },
  workshopLoad: {
    alignItems: 'flex-end',
  },
  workshopLoadValue: {
    fontSize: 28,
    fontWeight: 'bold',
  },
  workshopProgress: {
    height: 6,
    backgroundColor: '#334155',
    borderRadius: 3,
    overflow: 'hidden',
    marginTop: 8,
  },
  workshopProgressBar: {
    height: '100%',
    borderRadius: 3,
  },
  bottleneckBadge: {
    marginTop: 10,
    backgroundColor: 'rgba(239, 68, 68, 0.1)',
    borderRadius: 8,
    padding: 8,
    alignItems: 'center',
  },
  bottleneckText: {
    color: '#ef4444',
    fontSize: 12,
    fontWeight: 'bold',
  },
  problemCard: {
    marginBottom: 12,
    backgroundColor: '#1e293b',
    borderLeftWidth: 0,
  },
  problemHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  problemTitle: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  problemBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  problemBadgeText: {
    color: '#ffffff',
    fontSize: 11,
    fontWeight: 'bold',
  },
  problemDescription: {
    color: '#94a3b8',
    fontSize: 14,
    lineHeight: 20,
  },
});