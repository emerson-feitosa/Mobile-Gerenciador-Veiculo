import { Veiculo, IVeiculo } from "../models/Veiculo";

export async function recuperarTodos() {
  return await Veiculo.find();
}

export async function recuperarPorId(id: string) {
  return await Veiculo.findById(id);
}

export async function cadastrar(dados: IVeiculo) {
  return await Veiculo.create(dados);
}

export async function atualizarPorId(id: string, dados: IVeiculo) {
  return await Veiculo.findByIdAndUpdate(id, dados, { new: true, runValidators: true });
}

export async function removerPorId(id: string) {
  return await Veiculo.findByIdAndDelete(id);
}
