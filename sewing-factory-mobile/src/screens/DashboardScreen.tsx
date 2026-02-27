import React, { useState } from 'react';
import { View, ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Card, StatCard, SectionTitle, OrderItem, formatMoney } from '../components/common';

const STATS = [
  { label: 'Прибыль месяц', value: '485 000 ₽', change: '+12%', up: true },
  { label: 'Выручка', value: '1 890 000 ₽', change: '+8%', up: true },
  { label: 'Расходы', value: '1 405 000 ₽', change: '+3%', up: false },
  { label: 'Маржинальность', value: '25.7%', change: '+1.2%', up: true },
];

const ORDERS = [
  { id: 'З-2024-001', client: 'ООО "Мода"', model: 'Куртка', quantity: 150, status: 'sewing', statusText: 'Пошив', progress: 65 },
  { id: 'З-2024-002', client: 'ИП Петров', model: 'Брюки', quantity: 200, status: 'cutting', statusText: 'Раскрой', progress: 20 },
  { id: 'З-2024-003', client: 'ТК "Стиль"', model: 'Пальто', quantity: 80, status: 'qc', statusText: 'ОТК', progress: 90 },
];

export default function DashboardScreen() {
  const [refreshing] = useState(false);

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Швейная Фабрика</Text>
          <Text style={styles.headerSubtitle}>Обновлено: {new Date().toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' })}</Text>
        </View>

        {/* Stats Grid */}
        <View style={styles.statsGrid}>
          {STATS.map((stat, index) => (
            <StatCard
              key={index}
              label={stat.label}
              value={stat.value}
              color={stat.up ? '#22c55e' : '#ef4444'}
            />
          ))}
        </View>

        {/* Quick Actions */}
        <SectionTitle>🚀 Быстрые действия</SectionTitle>
        <View style={styles.actionsGrid}>
          {[
            { icon: '📈', title: 'Отчёт' },
            { icon: '📋', title: 'Заказы' },
            { icon: '👥', title: 'Бригады' },
            { icon: '📦', title: 'Склад' },
          ].map((action, index) => (
            <View key={index} style={styles.actionCard}>
              <Text style={styles.actionIcon}>{action.icon}</Text>
              <Text style={styles.actionTitle}>{action.title}</Text>
            </View>
          ))}
        </View>

        {/* Best Team */}
        <Card style={[styles.bestTeamCard, { borderLeftColor: '#6366f1', borderLeftWidth: 4 }]}>
          <Text style={styles.bestTeamTitle}>🏆 Лучшая бригада месяца</Text>
          <View style={styles.bestTeamContent}>
            <View style={styles.bestTeamEmoji}>🥇</View>
            <View>
              <Text style={styles.bestTeamName}>Бригада №3</Text>
              <Text style={styles.bestTeamInfo}>Сидоров И.П. • 12 чел. • 98% качества</Text>
            </View>
          </View>
        </Card>

        {/* Active Orders */}
        <SectionTitle>📋 Активные заказы</SectionTitle>
        {ORDERS.map((order, index) => (
          <OrderItem key={index} order={order} />
        ))}

        {/* Production Overview */}
        <SectionTitle>🏭 Загруженность производства</SectionTitle>
        <View style={styles.statsGrid}>
          <StatCard label="Раскрой" value="25%" icon="✂️" />
          <StatCard label="Пошив" value="55%" icon="🧵" />
          <StatCard label="ОТК" value="20%" icon="✅" />
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>🏭 Швейцария Фабрика v1.0</Text>
        </View>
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
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -6,
  },
  actionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -6,
    marginBottom: 16,
  },
  actionCard: {
    backgroundColor: '#1e293b',
    borderRadius: 12,
    padding: 16,
    width: (100 - 3) + '%',
    marginHorizontal: '1.5%',
    alignItems: 'center',
    marginBottom: 12,
  },
  actionIcon: {
    fontSize: 32,
    marginBottom: 8,
  },
  actionTitle: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '600',
  },
  bestTeamCard: {
    marginBottom: 16,
  },
  bestTeamTitle: {
    color: '#818cf8',
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  bestTeamContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  bestTeamEmoji: {
    fontSize: 40,
    marginRight: 12,
  },
  bestTeamName: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  bestTeamInfo: {
    color: '#94a3b8',
    fontSize: 13,
    marginTop: 2,
  },
  footer: {
    paddingVertical: 20,
    alignItems: 'center',
  },
  footerText: {
    color: '#64748b',
    fontSize: 12,
  },
});