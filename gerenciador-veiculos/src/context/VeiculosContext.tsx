import React, { createContext, useContext, useEffect, useState } from 'react';
import { Veiculo } from '../types/veiculo';
import * as api from '../services/api';

interface VeiculosContextData {
  veiculos: Veiculo[];
  carregando: boolean;
  erro: string | null;
  carregarVeiculos: () => Promise<void>;
  adicionarVeiculo: (veiculo: api.DadosVeiculo) => Promise<void>;
  atualizarVeiculo: (veiculoAtualizado: Veiculo) => Promise<void>;
  alternarStatus: (veiculo: Veiculo) => Promise<void>;
  removerVeiculo: (id: string) => Promise<void>;
}

const VeiculosContext = createContext<VeiculosContextData>({} as VeiculosContextData);

export const VeiculosProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [veiculos, setVeiculos] = useState<Veiculo[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState<string | null>(null);

  // GET /veiculos — a lista exibida no app sempre vem da API
  const carregarVeiculos = async () => {
    setErro(null);
    try {
      const lista = await api.listarVeiculos();
      setVeiculos(lista);
    } catch {
      setErro('Não foi possível carregar os veículos. Verifique se a API está no ar.');
    }
    setCarregando(false);
  };

  // Carga inicial ao abrir o app
  useEffect(() => {
    carregarVeiculos();
  }, []);

  // POST /veiculos e, em seguida, busca a lista atualizada
  const adicionarVeiculo = async (novoVeiculo: api.DadosVeiculo) => {
    await api.criarVeiculo(novoVeiculo);
    await carregarVeiculos();
  };

  // PUT /veiculos/:id e, em seguida, busca a lista atualizada
  const atualizarVeiculo = async (veiculoAtualizado: Veiculo) => {
    const { _id, ...dados } = veiculoAtualizado;
    await api.editarVeiculo(_id, dados);
    await carregarVeiculos();
  };

  // PUT /veiculos/:id invertendo apenas o campo disponivel
  const alternarStatus = async (veiculo: Veiculo) => {
    await atualizarVeiculo({ ...veiculo, disponivel: !veiculo.disponivel });
  };

  // DELETE /veiculos/:id e, em seguida, busca a lista atualizada
  const removerVeiculo = async (id: string) => {
    await api.excluirVeiculo(id);
    await carregarVeiculos();
  };

  return (
    <VeiculosContext.Provider
      value={{
        veiculos,
        carregando,
        erro,
        carregarVeiculos,
        adicionarVeiculo,
        atualizarVeiculo,
        alternarStatus,
        removerVeiculo,
      }}
    >
      {children}
    </VeiculosContext.Provider>
  );
};

export const useVeiculos = () => useContext(VeiculosContext);
