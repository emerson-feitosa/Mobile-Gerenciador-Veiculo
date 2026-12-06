import { Request, Response } from "express";
import * as veiculoService from "../services/veiculoService";

// GET /veiculos
export async function listar(req: Request, res: Response) {
  const veiculos = await veiculoService.recuperarTodos();
  res.status(200).json(veiculos);
}

// GET /veiculos/:id
export async function buscarPorId(req: Request, res: Response) {
  try {
    const veiculo = await veiculoService.recuperarPorId(req.params.id as string);
    if (!veiculo) {
      return res.status(404).json({ mensagem: "Veículo não encontrado" });
    }
    res.status(200).json(veiculo);
  } catch {
    res.status(404).json({ mensagem: "Veículo não encontrado" });
  }
}

// POST /veiculos
export async function cadastrar(req: Request, res: Response) {
  try {
    const veiculo = await veiculoService.cadastrar(req.body);
    res.status(201).json(veiculo);
  } catch {
    res.status(400).json({ mensagem: "Dados do veículo inválidos" });
  }
}

// PUT /veiculos/:id
export async function atualizar(req: Request, res: Response) {
  try {
    const veiculo = await veiculoService.atualizarPorId(req.params.id as string, req.body);
    if (!veiculo) {
      return res.status(404).json({ mensagem: "Veículo não encontrado" });
    }
    res.status(200).json(veiculo);
  } catch {
    res.status(400).json({ mensagem: "Dados do veículo inválidos" });
  }
}

// DELETE /veiculos/:id
export async function remover(req: Request, res: Response) {
  try {
    const veiculo = await veiculoService.removerPorId(req.params.id as string);
    if (!veiculo) {
      return res.status(404).json({ mensagem: "Veículo não encontrado" });
    }
    res.status(204).send();
  } catch {
    res.status(404).json({ mensagem: "Veículo não encontrado" });
  }
}
