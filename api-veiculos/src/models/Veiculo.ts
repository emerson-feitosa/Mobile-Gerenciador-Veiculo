import { Schema, model } from "mongoose";

export interface IVeiculo {
  marca: string;
  modelo: string;
  ano: number;
  placa: string;
  imagem: string;
  disponivel: boolean;
}

const veiculoSchema = new Schema<IVeiculo>({
  marca: { type: String, required: true },
  modelo: { type: String, required: true },
  ano: { type: Number, required: true, min: 1900, max: 2026 },
  placa: { type: String, required: true, minlength: 7, maxlength: 7, uppercase: true },
  imagem: { type: String, required: true },
  disponivel: { type: Boolean, default: true },
});

export const Veiculo = model<IVeiculo>("Veiculo", veiculoSchema);
