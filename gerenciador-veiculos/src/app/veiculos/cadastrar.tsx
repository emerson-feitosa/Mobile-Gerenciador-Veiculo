import React, { useState } from 'react';
import {
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
  Platform,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useVeiculos } from '../../context/VeiculosContext';

export default function CadastrarVeiculoScreen() {
  const router = useRouter();
  const { adicionarVeiculo } = useVeiculos();

  const [marca, setMarca] = useState('');
  const [modelo, setModelo] = useState('');
  const [ano, setAno] = useState('');
  const [placa, setPlaca] = useState('');
  const [imagem, setImagem] = useState('');
  const [salvando, setSalvando] = useState(false);

  const handleSalvar = async () => {
    // 1. Validação de preenchimento obrigatório
    if (
      !marca.trim() ||
      !modelo.trim() ||
      !ano.trim() ||
      !placa.trim() ||
      !imagem.trim()
    ) {
      if (Platform.OS === 'web') {
        alert('Por favor, preencha todos os campos para continuar.');
      } else {
        Alert.alert('Campos Obrigatórios', 'Por favor, preencha todos os campos para continuar.');
      }
      return;
    }

    // 2. Validação do Ano (limites: 1900 a 2026)
    const anoNumero = parseInt(ano.trim(), 10);

    if (isNaN(anoNumero) || anoNumero > 2026 || anoNumero < 1900) {
      const msgAno = 'O ano do veículo não pode ser maior que 2026 nem menor do que 1900.';
      if (Platform.OS === 'web') {
        alert(msgAno);
      } else {
        Alert.alert('Ano Inválido', msgAno);
      }
      return;
    }

    // 3. Validação do tamanho da Placa (7 caracteres)
    const placaLimpa = placa.trim();
    if (placaLimpa.length !== 7) {
      const msgPlaca = 'A placa deve conter exatamente 7 caracteres.';
      if (Platform.OS === 'web') {
        alert(msgPlaca);
      } else {
        Alert.alert('Placa Inválida', msgPlaca);
      }
      return;
    }

    // 4. Envia o novo veículo para a API (POST /veiculos)
    setSalvando(true);
    try {
      await adicionarVeiculo({
        marca: marca.trim(),
        modelo: modelo.trim(),
        ano: anoNumero,
        placa: placaLimpa,
        imagem: imagem.trim(),
        disponivel: true,
      });
    } catch (e) {
      const msgErro = e instanceof Error ? e.message : 'Não foi possível cadastrar o veículo.';
      if (Platform.OS === 'web') alert(msgErro);
      else Alert.alert('Erro', msgErro);
      return;
    } finally {
      setSalvando(false);
    }

    // 5. Exibe mensagem de sucesso e retorna
    if (Platform.OS === 'web') {
      alert('Veículo cadastrado com sucesso!');
      router.back();
    } else {
      Alert.alert('Sucesso', 'Veículo cadastrado com sucesso!', [
        {
          text: 'OK',
          onPress: () => router.back(),
        },
      ]);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Novo Veículo</Text>

      <Text style={styles.label}>Marca *</Text>
      <TextInput
        style={styles.input}
        placeholder="Ex: Honda"
        placeholderTextColor="#9CA3AF"
        value={marca}
        onChangeText={setMarca}
      />

      <Text style={styles.label}>Modelo *</Text>
      <TextInput
        style={styles.input}
        placeholder="Ex: Civic"
        placeholderTextColor="#9CA3AF"
        value={modelo}
        onChangeText={setModelo}
      />

      <Text style={styles.label}>Ano *</Text>
      <TextInput
        style={styles.input}
        placeholder="Ex: 2022"
        placeholderTextColor="#9CA3AF"
        keyboardType="numeric"
        maxLength={4}
        value={ano}
        onChangeText={setAno}
      />

      <Text style={styles.label}>Placa *</Text>
      <TextInput
        style={styles.input}
        placeholder="Ex: ABC1D23 ou ABC1234"
        placeholderTextColor="#9CA3AF"
        maxLength={7}
        autoCapitalize="characters"
        value={placa}
        onChangeText={(text) => setPlaca(text.toUpperCase())}
      />

      <Text style={styles.label}>URL da Imagem *</Text>
      <TextInput
        style={styles.input}
        placeholder="https://exemplo.com/imagem.jpg"
        placeholderTextColor="#9CA3AF"
        value={imagem}
        onChangeText={setImagem}
      />

      <TouchableOpacity
        style={[styles.button, salvando && { opacity: 0.6 }]}
        onPress={handleSalvar}
        disabled={salvando}
      >
        <Text style={styles.buttonText}>
          {salvando ? 'Salvando...' : 'Cadastrar Veículo'}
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