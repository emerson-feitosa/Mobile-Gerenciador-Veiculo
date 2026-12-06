import express from "express";
import "dotenv/config";
import cors from "cors";
import veiculoRoutes from "./routes/veiculoRoutes";
import { conectarBanco } from "./config/database";

const app = express();
app.use(cors());
app.use(express.json());
app.use("/veiculos", veiculoRoutes);

async function iniciarServidor() {
  await conectarBanco();
  app.listen(process.env.PORT, () => {
    console.log("OK! Porta: " + process.env.PORT);
  });
}

iniciarServidor();
