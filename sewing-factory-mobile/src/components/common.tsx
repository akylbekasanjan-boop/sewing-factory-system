import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';

// Card Component
export const Card = ({ children, style, gradientColors }: any) => {
  if (gradientColors) {
    return (
      <View style={[styles.card, styles.gradientCard, { background: `linear-gradient(135deg, ${gradientColors[0]} 0%, ${gradientColors[1]} 100%)` }, style]}>
        {children}
      </View>
    );
  }
  return <View style={[styles.card, style]}>{children}</View>;
};

// Stat Card
export const StatCard = ({ label, value, color = '#ffffff', icon }: any) => (
  <Card style={styles.statCard}>
    <Text style={styles.statLabel}>{icon} {label}</Text>
    <Text style={[styles.statValue, { color }]}>{value}</Text>
  </Card>
);

// Button
export const Button = ({ title, onPress, style, danger = false }: any) => (
  <TouchableOpacity
    style={[styles.button, danger ? styles.buttonDanger : styles.buttonPrimary, style]}
    onPress={onPress}
  >
    <Text style={styles.buttonText}>{title}</Text>
  </TouchableOpacity>
);

// Section Title
export const SectionTitle = ({ children }: any) => (
  <Text style={styles.sectionTitle}>{children}</Text>
);

// Order Item
export const OrderItem = ({ order }: any) => (
  <Card style={styles.orderCard}>
    <View style={styles.orderHeader}>
      <Text style={styles.orderNumber}>{order.id}</Text>
      <View style={[styles.statusBadge, { backgroundColor: getStatusColor(order.status) }]}>
        <Text style={styles.statusText}>{order.statusText}</Text>
      </View>
    </View>
    <Text style={styles.orderTitle}>{order.model}</Text>
    <Text style={styles.orderClient}>{order.client} • {order.quantity} ед.</Text>
    
    <View style={styles.progressBar}>
      <View style={[styles.progressFill, { width: `${order.progress}%` }]} />
    </View>
    <Text style={styles.progressText}>Готовность: {order.progress}%</Text>
  </Card>
);

// Helper functions
function getStatusColor(status: string) {
  switch (status) {
    case 'cutting': return '#3b82f6';
    case 'sewing': return '#f97316';
    case 'qc': return '#22c55e';
    case 'completed': return '#8b5cf6';
    default: return '#64748b';
  }
}

export function formatMoney(value: number) {
  return new Intl.NumberFormat('ru-RU', {
    style: 'currency',
    currency: 'RUB',
    maximumFractionDigits: 0,
  }).format(value);
}

// Team Card
export const TeamCard = ({ team, onPress }: any) => (
  <TouchableOpacity style={styles.teamCard} onPress={onPress}>
    <View style={[styles.teamAvatar, { backgroundColor: getTeamColor(team.id) }]}>
      <Text style={styles.teamAvatarText}>{team.id}</Text>
    </View>
    <View style={styles.teamInfo}>
      <Text style={styles.teamName}>{team.name}</Text>
      <Text style={styles.teamStats}>{team.leader} • {team.members} чел.</Text>
    </View>
    <Text style={[styles.teamRating, { color: team.efficiency >= 95 ? '#22c55e' : team.efficiency >= 90 ? '#f59e0b' : '#ef4444' }]}>
      {team.efficiency}%
    </Text>
  </TouchableOpacity>
);

function getTeamColor(id: string) {
  const colors = ['#3b82f6', '#6366f1', '#8b5cf6', '#ec4899', '#f97316'];
  return colors[id as number] || '#3b82f6';
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#1e293b',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
  },
  gradientCard: {
    borderWidth: 0,
  },
  statCard: {
    flex: 1,
    minWidth: 145,
  },
  statLabel: {
    color: '#94a3b8',
    fontSize: 12,
    marginBottom: 4,
  },
  statValue: {
    color: '#ffffff',
    fontSize: 24,
    fontWeight: 'bold',
  },
  button: {
    padding: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  buttonPrimary: {
    backgroundColor: '#6366f1',
  },
  buttonDanger: {
    backgroundColor: '#ef4444',
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  sectionTitle: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: 'bold',
    marginVertical: 12,
  },
  orderCard: {
    marginBottom: 12,
  },
  orderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  orderNumber: {
    color: '#818cf8',
    fontSize: 14,
    fontWeight: 'bold',
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  statusText: {
    color: '#ffffff',
    fontSize: 10,
    fontWeight: 'bold',
  },
  orderTitle: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 2,
  },
  orderClient: {
    color: '#94a3b8',
    fontSize: 13,
    marginBottom: 10,
  },
  progressBar: {
    height: 8,
    backgroundColor: '#334155',
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: 4,
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#6366f1',
    borderRadius: 4,
  },
  progressText: {
    color: '#94a3b8',
    fontSize: 12,
  },
  teamCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1e293b',
    borderRadius: 12,
    padding: 12,
    marginBottom: 8,
  },
  teamAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  teamAvatarText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  teamInfo: {
    flex: 1,
    marginLeft: 12,
  },
  teamName: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: 'bold',
  },
  teamStats: {
    color: '#94a3b8',
    fontSize: 12,
  },
  teamRating: {
    fontSize: 20,
    fontWeight: 'bold',
  },
});