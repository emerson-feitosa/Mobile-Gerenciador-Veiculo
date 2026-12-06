import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface StatusBadgeProps {
  disponivel: boolean;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ disponivel }) => {
  return (
    <View style={[styles.badge, disponivel ? styles.disponivel : styles.indisponivel]}>
      <Text style={styles.text}>
        {disponivel ? 'Disponível' : 'Em Uso / Indisponível'}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  badge: {
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 12,
    alignSelf: 'flex-start',
  },
  disponivel: {
    backgroundColor: '#D1FAE5',
  },
  indisponivel: {
    backgroundColor: '#FEE2E2',
  },
  text: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#1F2937',
  },
});