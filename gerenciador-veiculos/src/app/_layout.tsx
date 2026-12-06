import { Stack } from 'expo-router';
import { VeiculosProvider } from '../context/VeiculosContext';

export default function Layout() {
  return (
    <VeiculosProvider>
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: '#1E3A8A' },
          headerTintColor: '#FFFFFF',
          headerTitleStyle: { fontWeight: 'bold' },
        }}
      >
        <Stack.Screen name="index" options={{ title: 'Início' }} />
        <Stack.Screen name="veiculos/index" options={{ title: 'Frota de Veículos' }} />
        <Stack.Screen name="veiculos/[id]" options={{ title: 'Detalhes do Veículo' }} />
        <Stack.Screen name="veiculos/cadastrar" options={{ title: 'Cadastrar Veículo' }} />
      </Stack>
    </VeiculosProvider>
  );
}