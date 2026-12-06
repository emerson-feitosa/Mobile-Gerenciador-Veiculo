import React, { useState } from 'react';
import {
  View,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  Text,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useVeiculos } from '../../context/VeiculosContext';
import { VeiculoCard } from '../../components/VeiculoCard';

export default function VeiculosScreen() {
  const router = useRouter();
  const { veiculos, carregando, erro, carregarVeiculos } = useVeiculos();

  // Estado para controlar a quantidade de itens visíveis (Inicia exibindo 5)
  const [limite, setLimite] = useState(5);

  // Corta o array do contexto para exibir apenas até a quantidade do limite atual
  const veiculosExibidos = veiculos.slice(0, limite);

  const handleCarregarMais = () => {
    setLimite((prevLimite) => prevLimite + 5);
  };

  // Primeira carga da API em andamento
  if (carregando) {
    return (
      <View style={styles.centro}>
        <Text style={styles.mensagem}>Carregando veículos...</Text>
      </View>
    );
  }

  // Falha ao acessar a API
  if (erro) {
    return (
      <View style={styles.centro}>
        <Text style={styles.mensagem}>{erro}</Text>
        <TouchableOpacity style={styles.retryButton} onPress={carregarVeiculos}>
          <Text style={styles.loadMoreButtonText}>Tentar novamente</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Botão Superior para ir à tela de cadastro */}
      <TouchableOpacity
        style={styles.addButton}
        onPress={() => router.push('/veiculos/cadastrar' as any)}
      >
        <Text style={styles.addButtonText}>+ Cadastrar Novo Veículo</Text>
      </TouchableOpacity>

      {/* Lista de Veículos */}
      <FlatList
        data={veiculosExibidos}
        keyExtractor={(item) => item._id}
        renderItem={({ item }) => (
          <VeiculoCard
            veiculo={item}
            onPress={() =>
              router.push({
                pathname: '/veiculos/[id]',
                params: { id: item._id },
              })
            }
          />
        )}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <Text style={styles.mensagem}>Nenhum veículo cadastrado.</Text>
        }
        ListFooterComponent={() =>
          // Exibe o botão de carregar mais apenas se houverem mais itens no array do que os exibidos
          limite < veiculos.length ? (
            <TouchableOpacity
              style={styles.loadMoreButton}
              onPress={handleCarregarMais}
            >
              <Text style={styles.loadMoreButtonText}>
                Carregar Mais ({veiculos.length - limite} restantes)
              </Text>
            </TouchableOpacity>
          ) : null
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F4F6',
  },
  centro: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
    backgroundColor: '#F3F4F6',
  },
  mensagem: {
    fontSize: 16,
    color: '#6B7280',
    textAlign: 'center',
    marginTop: 12,
  },
  retryButton: {
    backgroundColor: '#1E3A8A',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    marginTop: 16,
  },
  addButton: {
    backgroundColor: '#10B981',
    margin: 16,
    marginBottom: 4,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  addButtonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 16,
  },
  listContent: {
    padding: 16,
  },
  loadMoreButton: {
    backgroundColor: '#1E3A8A',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 8,
    marginBottom: 20,
  },
  loadMoreButtonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 14,
  },
});
