export interface Veiculo {
  _id: string; // gerado pelo MongoDB
  modelo: string;
  marca: string;
  ano: number;
  placa: string;
  imagem: string;
  disponivel: boolean;
}
