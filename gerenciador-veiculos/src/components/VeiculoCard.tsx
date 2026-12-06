import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { Veiculo } from '../types/veiculo';
import { StatusBadge } from './StatusBadge';

interface VeiculoCardProps {
  veiculo: Veiculo;
  onPress: () => void;
}

export const VeiculoCard: React.FC<VeiculoCardProps> = ({ veiculo, onPress }) => {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.8}>
      <Image source={{ uri: veiculo.imagem }} style={styles.image} />
      <View style={styles.infoContainer}>
        <Text style={styles.title}>{veiculo.marca} {veiculo.modelo}</Text>
        <Text style={styles.subtitle}>Ano: {veiculo.ano} | Placa: {veiculo.placa}</Text>
        <View style={styles.statusWrapper}>
          <StatusBadge disponivel={veiculo.disponivel} />
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    marginBottom: 12,
    flexDirection: 'row',
    overflow: 'hidden',
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  image: {
    width: 100,
    height: 100,
  },
  infoContainer: {
    flex: 1,
    padding: 10,
    justifyContent: 'center',
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#111827',
  },
  subtitle: {
    fontSize: 14,
    color: '#6B7280',
    marginVertical: 4,
  },
  statusWrapper: {
    marginTop: 4,
  },
});