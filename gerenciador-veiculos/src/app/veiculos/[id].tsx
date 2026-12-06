import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
  Platform,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useVeiculos } from '../../context/VeiculosContext';
import { StatusBadge } from '../../components/StatusBadge';

function mostrarMensagem(titulo: string, mensagem: string, aoConfirmar?: () => void) {
  if (Platform.OS === 'web') {
    alert(mensagem);
    aoConfirmar?.();
  } else {
    Alert.alert(titulo, mensagem, [{ text: 'OK', onPress: aoConfirmar }]);
  }
}

export default function DetalhesVeiculoScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { veiculos, alternarStatus, removerVeiculo } = useVeiculos();
  const [processando, setProcessando] = useState(false);

  // Procura o veículo na lista que veio da API (atualizada após cada edição)
  const veiculo = veiculos.find((item) => item._id === id);

  if (!veiculo) {
    return (
      <View style={styles.notFoundContainer}>
        <Text style={styles.notFoundText}>Veículo não encontrado.</Text>
      </View>
    );
  }

  const handleAlternarStatus = async () => {
    setProcessando(true);
    try {
      await alternarStatus(veiculo);
    } catch (e) {
      mostrarMensagem('Erro', e instanceof Error ? e.message : 'Não foi possível alterar o status.');
    } finally {
      setProcessando(false);
    }
  };

  const excluir = async () => {
    setProcessando(true);
    try {
      await removerVeiculo(veiculo._id);
      mostrarMensagem('Sucesso', 'Veículo deletado com sucesso!', () => router.back());
    } catch (e) {
      mostrarMensagem('Erro', e instanceof Error ? e.message : 'Não foi possível excluir o veículo.');
    } finally {
      setProcessando(false);
    }
  };

  const handleConfirmarExclusao = () => {
    const pergunta = `Tem certeza que deseja excluir o veículo ${veiculo.marca} ${veiculo.modelo}?`;
    if (Platform.OS === 'web') {
      if (window.confirm(pergunta)) excluir();
    } else {
      Alert.alert('Confirmar Exclusão', pergunta, [
        { text: 'Cancelar', style: 'cancel' },
        { text: 'Excluir', style: 'destructive', onPress: excluir },
      ]);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Image source={{ uri: veiculo.imagem }} style={styles.image} />

      <View style={styles.infoContainer}>
        <View style={styles.headerRow}>
          <Text style={styles.title}>
            {veiculo.marca} {veiculo.modelo}
          </Text>
          <StatusBadge disponivel={veiculo.disponivel} />
        </View>

        <Text style={styles.detail}>
          <Text style={styles.detailLabel}>Ano: </Text>
          {veiculo.ano}
        </Text>
        <Text style={styles.detail}>
          <Text style={styles.detailLabel}>Placa: </Text>
          {veiculo.placa}
        </Text>

        {/* Botão de Alternar Status (Verde para Disponível, Laranja para Indisponível) */}
        <TouchableOpacity
          style={[
            styles.statusButton,
            { backgroundColor: veiculo.disponivel ? '#F97316' : '#10B981' },
            processando && styles.disabled,
          ]}
          disabled={processando}
          onPress={handleAlternarStatus}
        >
          <Text style={styles.buttonText}>
            {veiculo.disponivel ? 'Marcar como Indisponível' : 'Marcar como Disponível'}
          </Text>
        </TouchableOpacity>

        {/* Botão de Editar Veículo */}
        <TouchableOpacity
          style={[styles.editButton, processando && styles.disabled]}
          disabled={processando}
          onPress={() =>
            router.push({
              pathname: '/veiculos/editar/[id]',
              params: { id: veiculo._id },
            })
          }
        >
          <Text style={styles.buttonText}>Editar Veículo</Text>
        </TouchableOpacity>

        {/* Botão de Excluir Veículo */}
        <TouchableOpacity
          style={[styles.deleteButton, processando && styles.disabled]}
          disabled={processando}
          onPress={handleConfirmarExclusao}
        >
          <Text style={styles.deleteButtonText}>Excluir Veículo</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: '#F3F4F6',
    flexGrow: 1,
  },
  notFoundContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  notFoundText: {
    fontSize: 18,
    color: '#6B7280',
  },
  image: {
    width: '100%',
    height: 220,
    borderRadius: 12,
    marginBottom: 16,
  },
  infoContainer: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#111827',
  },
  detail: {
    fontSize: 16,
    color: '#374151',
    marginBottom: 8,
  },
  detailLabel: {
    fontWeight: 'bold',
  },
  statusButton: {
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 16,
  },
  editButton: {
    backgroundColor: '#3B82F6',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 12,
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 15,
  },
  deleteButton: {
    backgroundColor: '#DC2626',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 12,
  },
  deleteButtonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 15,
  },
  disabled: {
    opacity: 0.6,
  },
});
