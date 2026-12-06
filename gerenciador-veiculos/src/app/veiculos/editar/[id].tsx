import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
  Platform,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useVeiculos } from '../../../context/VeiculosContext';
import { buscarVeiculo } from '../../../services/api';
import { Veiculo } from '../../../types/veiculo';

export default function EditarVeiculoScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { atualizarVeiculo } = useVeiculos();

  const [veiculo, setVeiculo] = useState<Veiculo | null>(null);
  const [carregando, setCarregando] = useState(true);
  const [salvando, setSalvando] = useState(false);

  const [marca, setMarca] = useState('');
  const [modelo, setModelo] = useState('');
  const [ano, setAno] = useState('');
  const [placa, setPlaca] = useState('');
  const [imagem, setImagem] = useState('');

  // GET /veiculos/:id — carrega os dados atuais para preencher o formulário
  useEffect(() => {
    const carregarVeiculo = async () => {
      try {
        const dados = await buscarVeiculo(id);
        setVeiculo(dados);
        setMarca(dados.marca);
        setModelo(dados.modelo);
        setAno(String(dados.ano));
        setPlaca(dados.placa);
        setImagem(dados.imagem);
      } catch {
        setVeiculo(null);
      }
      setCarregando(false);
    };

    carregarVeiculo();
  }, [id]);

  if (carregando) {
    return (
      <View style={styles.notFoundContainer}>
        <Text style={styles.notFoundText}>Carregando...</Text>
      </View>
    );
  }

  if (!veiculo) {
    return (
      <View style={styles.notFoundContainer}>
        <Text style={styles.notFoundText}>Veículo não encontrado.</Text>
      </View>
    );
  }

  const handleSalvar = async () => {
    // 1. Validação: Todos os campos obrigatórios
    if (
      !marca.trim() ||
      !modelo.trim() ||
      !ano.trim() ||
      !placa.trim() ||
      !imagem.trim()
    ) {
      const msg = 'Por favor, preencha todos os campos para continuar.';
      if (Platform.OS === 'web') alert(msg);
      else Alert.alert('Campos Obrigatórios', msg);
      return;
    }

    // 2. Validação do Ano (1900 a 2026)
    const anoNumero = parseInt(ano.trim(), 10);
    if (isNaN(anoNumero) || anoNumero > 2026 || anoNumero < 1900) {
      const msgAno = 'O ano do veículo não pode ser maior que 2026 nem menor do que 1900.';
      if (Platform.OS === 'web') alert(msgAno);
      else Alert.alert('Ano Inválido', msgAno);
      return;
    }

    // 3. Validação do tamanho da Placa (7 caracteres)
    const placaLimpa = placa.trim();
    if (placaLimpa.length !== 7) {
      const msgPlaca = 'A placa deve conter exatamente 7 caracteres.';
      if (Platform.OS === 'web') alert(msgPlaca);
      else Alert.alert('Placa Inválida', msgPlaca);
      return;
    }

    // 4. Envia a atualização para a API (PUT /veiculos/:id)
    setSalvando(true);
    try {
      await atualizarVeiculo({
        _id: veiculo._id,
        marca: marca.trim(),
        modelo: modelo.trim(),
        ano: anoNumero,
        placa: placaLimpa,
        imagem: imagem.trim(),
        disponivel: veiculo.disponivel,
      });
    } catch (e) {
      const msgErro = e instanceof Error ? e.message : 'Não foi possível atualizar o veículo.';
      if (Platform.OS === 'web') alert(msgErro);
      else Alert.alert('Erro', msgErro);
      return;
    } finally {
      setSalvando(false);
    }

    // 5. Exibe a mensagem de sucesso e retorna
    if (Platform.OS === 'web') {
      alert('Veículo atualizado com sucesso!');
      router.back();
    } else {
      Alert.alert('Sucesso', 'Veículo atualizado com sucesso!', [
        {
          text: 'OK',
          onPress: () => router.back(),
        },
      ]);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Editar Veículo</Text>

      <Text style={styles.label}>Marca *</Text>
      <TextInput
        style={styles.input}
        value={marca}
        onChangeText={setMarca}
      />

      <Text style={styles.label}>Modelo *</Text>
      <TextInput
        style={styles.input}
        value={modelo}
        onChangeText={setModelo}
      />

      <Text style={styles.label}>Ano *</Text>
      <TextInput
        style={styles.input}
        keyboardType="numeric"
        maxLength={4}
        value={ano}
        onChangeText={setAno}
      />

      <Text style={styles.label}>Placa *</Text>
      <TextInput
        style={styles.input}
        maxLength={7}
        autoCapitalize="characters"
        value={placa}
        onChangeText={(text) => setPlaca(text.toUpperCase())}
      />

      <Text style={styles.label}>URL da Imagem *</Text>
      <TextInput
        style={styles.input}
        value={imagem}
        onChangeText={setImagem}
      />

      <TouchableOpacity
        style={[styles.button, salvando && { opacity: 0.6 }]}
        onPress={handleSalvar}
        disabled={salvando}
      >
        <Text style={styles.buttonText}>
          {salvando ? 'Salvando...' : 'Salvar Alterações'}
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#F3F4F6',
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
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1E3A8A',
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 6,
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
    color: '#111827',
    marginBottom: 16,
  },
  button: {
    backgroundColor: '#1E3A8A',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});