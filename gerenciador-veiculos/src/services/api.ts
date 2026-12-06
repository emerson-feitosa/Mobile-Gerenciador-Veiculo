import { Veiculo } from '../types/veiculo';

// URL base da API publicada no Render.
// Para testar com a API rodando no PC, use 'http://localhost:3000'.
export const API_URL = 'https://mobile-gerenciador-veiculo.onrender.com';

export type DadosVeiculo = Omit<Veiculo, '_id'>;

// Se a API responder com erro, lança a mensagem enviada por ela
async function verificarErro(resposta: Response) {
  if (!resposta.ok) {
    const corpo = await resposta.json();
    throw new Error(corpo.mensagem);
  }
}

// GET /veiculos
export async function listarVeiculos(): Promise<Veiculo[]> {
  const resposta = await fetch(`${API_URL}/veiculos`);
  await verificarErro(resposta);
  return await resposta.json();
}

// GET /veiculos/:id
export async function buscarVeiculo(id: string): Promise<Veiculo> {
  const resposta = await fetch(`${API_URL}/veiculos/${id}`);
  await verificarErro(resposta);
  return await resposta.json();
}

// POST /veiculos
export async function criarVeiculo(dados: DadosVeiculo): Promise<Veiculo> {
  const resposta = await fetch(`${API_URL}/veiculos`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(dados),
  });
  await verificarErro(resposta);
  return await resposta.json();
}

// PUT /veiculos/:id
export async function editarVeiculo(id: string, dados: DadosVeiculo): Promise<Veiculo> {
  const resposta = await fetch(`${API_URL}/veiculos/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(dados),
  });
  await verificarErro(resposta);
  return await resposta.json();
}

// DELETE /veiculos/:id (responde 204, sem corpo)
export async function excluirVeiculo(id: string): Promise<void> {
  const resposta = await fetch(`${API_URL}/veiculos/${id}`, { method: 'DELETE' });
  await verificarErro(resposta);
}
